/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Submission {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface DashboardStats {
  totalCount: number;
  todayCount: number;
  unansweredCount: number; // For demo/interaction, maybe we can flag read status too!
}
