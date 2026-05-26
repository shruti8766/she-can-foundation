import express from "express";
import path from "path";
import Database from "better-sqlite3";
import { createServer as createViteServer } from "vite";

// Initialize state-of-the-art SQLite database
const dbPath = path.resolve(process.cwd(), "she_can_foundation.db");
const db = new Database(dbPath);

// Establish clean submissions table schema with proper indexes
db.exec(`
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'New',
    isStarred INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(createdAt);
  CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions(email);
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing middleware
  app.use(express.json());

  // API Route: Post Submission
  app.post("/api/submissions", (req, res) => {
    try {
      const { name, email, message } = req.body;

      // Backend Input Validation
      if (!name || typeof name !== "string" || name.trim().length === 0) {
        return res.status(400).json({ error: "Name is required." });
      }
      if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: "Please provide a valid email address." });
      }
      if (!message || typeof message !== "string" || message.trim().length === 0) {
        return res.status(400).json({ error: "Message is required." });
      }

      // Security Sanitization
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();
      const cleanMessage = message.trim();

      // Insert record
      const stmt = db.prepare(
        "INSERT INTO submissions (name, email, message) VALUES (?, ?, ?)"
      );
      const info = stmt.run(cleanName, cleanEmail, cleanMessage);

      // Fetch the created record
      const selectStmt = db.prepare("SELECT * FROM submissions WHERE id = ?");
      const record = selectStmt.get(info.lastInsertRowid);

      return res.status(201).json({
        success: true,
        message: "Form Submitted Successfully",
        data: record,
      });
    } catch (err: any) {
      console.error("Database error during submission insertion:", err);
      return res.status(500).json({ error: "Internal server error." });
    }
  });

  // API Route: Get all Submissions & stats with dynamic search and toggles
  app.get("/api/submissions", (req, res) => {
    try {
      const { search } = req.query;

      let submissions;
      if (search && typeof search === "string" && search.trim() !== "") {
        const queryTerm = `%${search.trim().toLowerCase()}%`;
        const stmt = db.prepare(
          `SELECT * FROM submissions 
           WHERE LOWER(name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(message) LIKE ? 
           ORDER BY createdAt DESC`
        );
        submissions = stmt.all(queryTerm, queryTerm, queryTerm);
      } else {
        const stmt = db.prepare("SELECT * FROM submissions ORDER BY createdAt DESC");
        submissions = stmt.all();
      }

      return res.json(submissions);
    } catch (err: any) {
      console.error("Database error while searching submissions:", err);
      return res.status(500).json({ error: "Failed to retrieve submissions." });
    }
  });

  // API Route: Get dynamic analytics statistics for the admin dashboard
  app.get("/api/submissions/stats", (req, res) => {
    try {
      // 1. Total submission count
      const totalStmt = db.prepare("SELECT COUNT(*) as count FROM submissions");
      const totalCount = (totalStmt.get() as any).count;

      // 2. Submissions today
      const todayStmt = db.prepare(`
        SELECT COUNT(*) as count FROM submissions 
        WHERE date(createdAt) = date('now')
      `);
      const todayCount = (todayStmt.get() as any).count;

      // 3. Starred or urgent messages
      const starredStmt = db.prepare(`
        SELECT COUNT(*) as count FROM submissions 
        WHERE isStarred = 1
      `);
      const starredCount = (starredStmt.get() as any).count;

      // 4. Submissions timeline group by date (for a micro visual metric in dashboard)
      const chartStmt = db.prepare(`
        SELECT date(createdAt) as date, COUNT(*) as count 
        FROM submissions 
        GROUP BY date 
        ORDER BY date ASC 
        LIMIT 7
      `);
      const timeline = chartStmt.all();

      return res.json({
        totalCount,
        todayCount,
        starredCount,
        timeline,
      });
    } catch (err: any) {
      console.error("Database error during fetching stats:", err);
      return res.status(500).json({ error: "Failed to retrieve statistics." });
    }
  });

  // API Route: Delete submission
  app.delete("/api/submissions/:id", (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid submission ID." });
      }

      const checkStmt = db.prepare("SELECT * FROM submissions WHERE id = ?");
      const record = checkStmt.get(id);

      if (!record) {
        return res.status(404).json({ error: "Submission not found." });
      }

      const deleteStmt = db.prepare("DELETE FROM submissions WHERE id = ?");
      deleteStmt.run(id);

      return res.json({ success: true, message: "Submission deleted successfully." });
    } catch (err) {
      console.error("Database error during deletion:", err);
      return res.status(500).json({ error: "Failed to delete submission." });
    }
  });

  // API Route: Star Toggle
  app.post("/api/submissions/:id/star", (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid submission ID." });
      }

      const checkStmt = db.prepare("SELECT isStarred FROM submissions WHERE id = ?");
      const record = checkStmt.get(id) as any;

      if (!record) {
        return res.status(404).json({ error: "Submission not found." });
      }

      const newStarredVal = record.isStarred === 1 ? 0 : 1;
      const updateStmt = db.prepare("UPDATE submissions SET isStarred = ? WHERE id = ?");
      updateStmt.run(newStarredVal, id);

      return res.json({ success: true, isStarred: !!newStarredVal });
    } catch (err) {
      console.error("Database error during starring toggles:", err);
      return res.status(500).json({ error: "Failed to update star rating." });
    }
  });

  // API Route: Status Update Toggle
  app.post("/api/submissions/:id/status", (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { status } = req.body;
      if (isNaN(id) || !status) {
        return res.status(400).json({ error: "Invalid status parameters." });
      }

      const updateStmt = db.prepare("UPDATE submissions SET status = ? WHERE id = ?");
      updateStmt.run(status, id);

      return res.json({ success: true, status });
    } catch (err) {
      console.error("Database error during status update:", err);
      return res.status(500).json({ error: "Failed to update status." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production environment context
    console.log("Starting in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[She Can Foundation Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start full-stack server:", error);
});
