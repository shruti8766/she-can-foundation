/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { 
  Users, Calendar, Star, Trash2, Search, ExternalLink, 
  Mail, MessageSquare, Clock, Filter, Sparkles, RefreshCw,
  Award, Copy, Check, ChevronDown, CheckCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Submission {
  id: number;
  name: string;
  email: string;
  message: string;
  status: string;
  isStarred: number;
  createdAt: string;
}

interface Stats {
  totalCount: number;
  todayCount: number;
  starredCount: number;
  timeline: { date: string, count: number }[];
}

interface AdminDashboardProps {
  onRefreshCount: () => void;
}

export default function AdminDashboard({ onRefreshCount }: AdminDashboardProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalCount: 0,
    todayCount: 0,
    starredCount: 0,
    timeline: []
  });
  const [search, setSearch] = useState("");
  const [filterStarredOnly, setFilterStarredOnly] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  // Fetch functions
  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch stats
      const statsRes = await fetch("/api/submissions/stats");
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }

      // Fetch list
      const listRes = await fetch(`/api/submissions?search=${encodeURIComponent(search)}`);
      if (listRes.ok) {
        const listData = await listRes.json();
        setSubmissions(listData);
      }
    } catch (err) {
      console.error("Error retrieving admin panel data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search]);

  // Actions
  const handleToggleStar = async (id: number) => {
    try {
      const res = await fetch(`/api/submissions/${id}/star`, { method: "POST" });
      if (res.ok) {
        // Optimistic state updates
        setSubmissions(prev => prev.map(s => s.id === id ? { ...s, isStarred: s.isStarred === 1 ? 0 : 1 } : s));
        setStats(prev => ({
          ...prev,
          starredCount: prev.starredCount + (submissions.find(s => s.id === id)?.isStarred === 1 ? -1 : 1)
        }));
        if (selectedSubmission?.id === id) {
          setSelectedSubmission(prev => prev ? { ...prev, isStarred: prev.isStarred === 1 ? 0 : 1 } : null);
        }
        onRefreshCount();
      }
    } catch (err) {
      console.error("Failed to star submission", err);
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/submissions/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status } : s));
        if (selectedSubmission?.id === id) {
          setSelectedSubmission(prev => prev ? { ...prev, status } : null);
        }
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/submissions/${id}`, { method: "DELETE" });
      if (res.ok) {
        setSubmissions(prev => prev.filter(s => s.id !== id));
        if (selectedSubmission?.id === id) {
          setSelectedSubmission(null);
        }
        setDeleteConfirmId(null);
        onRefreshCount();
        // re-fetch stats
        const statsRes = await fetch("/api/submissions/stats");
        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }
      }
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  const handleCopyToClipboard = (id: number, email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Filter computation - Live local filter on name and email to supplement DB searches
  const filteredSubmissions = submissions.filter(sub => {
    if (filterStarredOnly && sub.isStarred !== 1) return false;
    if (filterStatus !== "all" && sub.status !== filterStatus) return false;
    
    // Live client-side match to guarantee immediate response as user types
    if (search.trim() !== "") {
      const term = search.toLowerCase();
      const matchName = sub.name?.toLowerCase().includes(term);
      const matchEmail = sub.email?.toLowerCase().includes(term);
      const matchMessage = sub.message?.toLowerCase().includes(term);
      return matchName || matchEmail || matchMessage;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* Upper header color block */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white pt-12 pb-24">
        <div className="max-w-[1600px] mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                Submissions Dashboard
              </h1>
            </div>

            <button
              onClick={fetchData}
              disabled={isLoading}
              className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-xs font-semibold tracking-wide px-4 py-2.5 rounded-xl cursor-pointer transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>Refresh Records</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main container */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 -mt-12 relative z-10">

        {/* Dynamic Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Card 1: Total */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Total Submissions
              </p>
              <h3 className="text-3xl font-bold text-slate-800 mt-2">
                {stats.totalCount}
              </h3>
              <p className="text-xs text-gray-400 mt-1">Stored securely in SQLite database</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500">
              <Users className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Today */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Submissions Today
              </p>
              <h3 className="text-3xl font-bold text-slate-800 mt-2">
                {stats.todayCount}
              </h3>
              <p className="text-xs text-green-500 font-medium mt-1 flex items-center">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block mr-1.5 animate-pulse" />
                Live activity monitored
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: Starred */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Urgent / Starred
              </p>
              <h3 className="text-3xl font-bold text-slate-800 mt-2">
                {stats.starredCount}
              </h3>
              <p className="text-xs text-gray-400 mt-1">Flagged for immediate review</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500">
              <Star className="w-6 h-6 fill-amber-500/10" />
            </div>
          </div>

        </div>

        {/* Dashboard Filter Operations Rails */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400 focus:border-slate-400 focus:bg-white transition-all"
                placeholder="Search by name, email address, or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center space-x-1.5 bg-slate-50 border border-slate-100 p-1 rounded-xl">
                
                {/* Status Dropdown */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-600 px-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Response Statuses</option>
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Actioned">Actioned</option>
                </select>

              </div>

              {/* Starred Switch */}
              <button
                onClick={() => setFilterStarredOnly(!filterStarredOnly)}
                className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  filterStarredOnly
                    ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${filterStarredOnly ? "fill-white" : ""}`} />
                <span>Starred Only</span>
              </button>
            </div>

          </div>
        </div>

        {/* Submissions List Grid & Details panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Feed / List */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-4">
            
            {isLoading && submissions.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
                <p className="text-sm">Querying SQLite submission arrays...</p>
              </div>
            ) : filteredSubmissions.length === 0 ? (
              
              /* Custom empty state */
              <div className="bg-white px-8 py-16 rounded-3xl border border-slate-100 text-center shadow-sm">
                <div className="w-16 h-16 bg-brand-blush-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-brand-blush-100 text-brand-blush-500">
                  <Mail className="w-8 h-8 font-light" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-800 mb-2">No Matching Inquiries Found</h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed font-light">
                  {search 
                    ? "We couldn't locate any records matching your keyword. Double-check your spelling or try another term."
                    : "Your connection feed is currently quiet. All submissions will emerge here permanently with timestamps."
                  }
                </p>
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="mt-6 px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition"
                  >
                    Clear Search
                  </button>
                )}
              </div>

            ) : (
              
              <div className="space-y-4">
                {filteredSubmissions.map((sub, index) => {
                  const dateFormatted = new Date(sub.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  });

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.05, 0.4) }}
                      key={sub.id}
                      className={`bg-white border rounded-2xl p-5 hover:shadow-md transition-all relative group cursor-pointer ${
                        selectedSubmission?.id === sub.id 
                          ? "border-brand-blush-300 ring-2 ring-brand-blush-50" 
                          : "border-slate-100"
                      }`}
                      onClick={() => setSelectedSubmission(sub)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          
                          {/* Top row */}
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 truncate text-sm">
                              {sub.name}
                            </h4>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                              sub.status === "New" 
                                ? "bg-blue-50 text-blue-600 border border-blue-100" 
                                : sub.status === "Reviewed"
                                ? "bg-amber-50 text-amber-600 border border-amber-100"
                                : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            }`}>
                              {sub.status || "New"}
                            </span>
                          </div>

                          {/* Email info line */}
                          <div className="text-xs text-slate-500 font-mono flex items-center space-x-1.5 select-all">
                            <span className="truncate">{sub.email}</span>
                          </div>

                          {/* Message Preview */}
                          <p className="text-xs text-slate-500 line-clamp-2 mt-4 leading-relaxed font-light">
                            {sub.message}
                          </p>

                          {/* Footer details info */}
                          <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-slate-50 text-[10px] text-slate-400">
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {dateFormatted}
                            </span>
                            <span className="bg-slate-100 text-slate-500 font-semibold px-2 py-0.5 rounded">
                              ID: #{sub.id}
                            </span>
                          </div>

                        </div>

                        {/* Action controllers on row */}
                        <div className="flex flex-col items-center justify-between h-20 shrink-0 select-none onClickStop">
                          
                          {/* Star switch icon */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleStar(sub.id);
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-300 hover:text-amber-500 transition-colors"
                          >
                            <Star className={`w-4 h-4 ${sub.isStarred === 1 ? "text-amber-500 fill-amber-500" : ""}`} />
                          </button>

                          {/* Delete switch trigger with pre-state checking */}
                          {deleteConfirmId === sub.id ? (
                            <div className="flex items-center space-x-1 bg-red-50 p-1 rounded-lg">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(sub.id);
                                }}
                                className="text-[10px] font-bold text-red-600 uppercase px-2 py-1 bg-red-100 rounded"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeleteConfirmId(null);
                                }}
                                className="text-[10px] font-semibold text-slate-400 px-1"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirmId(sub.id);
                              }}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}

                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </div>

            )}
          </div>

          {/* Right: Focused Detail Inspector Panel */}
          <div className="lg:col-span-12 xl:col-span-5 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 sticky top-24 select-none">
            {selectedSubmission ? (
              <div className="space-y-6">
                
                {/* Visual Header */}
                <div className="flex justify-between items-start border-b border-slate-100 pb-5">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 leading-tight">
                      {selectedSubmission.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">ID Code: #{selectedSubmission.id}</p>
                  </div>

                  <button
                    onClick={() => handleToggleStar(selectedSubmission.id)}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-amber-500 transition-colors"
                  >
                    <Star className={`w-5 h-5 ${selectedSubmission.isStarred === 1 ? "text-amber-500 fill-amber-500" : ""}`} />
                  </button>
                </div>

                {/* Submissions stats toggler metadata */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100/50">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Email Address
                    </span>
                    <div className="flex items-center justify-between gap-1.5 mt-1">
                      <span className="font-mono text-xs text-slate-700 truncate select-all">
                        {selectedSubmission.email}
                      </span>
                      <button
                        onClick={() => handleCopyToClipboard(selectedSubmission.id, selectedSubmission.email)}
                        className="p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 shrink-0"
                        title="Copy to clipboard"
                      >
                        {copiedId === selectedSubmission.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100/50">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide font-sans">
                      Receipt Timestamp
                    </span>
                    <span className="block text-xs font-semibold text-slate-700 mt-1">
                      {new Date(selectedSubmission.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </span>
                  </div>
                </div>

                {/* Status modifier dropdown rail */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Action Status Pipeline
                  </label>
                  <div className="flex gap-2">
                    {["New", "Reviewed", "Actioned"].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateStatus(selectedSubmission.id, st)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                          selectedSubmission.status === st
                            ? "bg-slate-900 border-slate-900 text-white"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Message Copy */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Inquiry Narrative Body
                  </label>
                  <div className="bg-gradient-to-tr from-slate-50 to-white border border-slate-100 p-5 rounded-2xl max-h-60 overflow-y-auto leading-relaxed text-sm text-slate-600 font-light select-text">
                    <MessageSquare className="w-4 h-4 text-slate-300 mb-3 block" />
                    {selectedSubmission.message}
                  </div>
                </div>

                {/* Email launch anchor button */}
                <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                  <a
                    href={`mailto:${selectedSubmission.email}?subject=Thank%20you%20for%20connecting%20with%20She%20Can%20Foundation&body=Dear%20${encodeURIComponent(selectedSubmission.name)},%20`}
                    className="flex-1 flex items-center justify-center space-x-2 py-3 bg-brand-blush-500 hover:bg-brand-blush-600 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-blush-100 cursor-pointer transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Launch Native Email Mailer</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>
            ) : (
              <div className="text-center py-16 text-slate-400 space-y-3">
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300 rounded-full mx-auto">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-slate-700 text-sm">No record selected</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto leading-normal font-light">
                  Click on any contact row submission in the feed to explore their message narrative, update priority rankings, or draft native email inquiries.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
