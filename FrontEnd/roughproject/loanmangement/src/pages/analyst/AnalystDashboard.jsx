import React from "react";
import { Link } from "react-router-dom";

const AnalystDashboard = () => {
  // Dummy stats (replace with API later)
  const stats = {
    totalApplications: 120,
    pendingReviews: 18,
    approvedToday: 6,
    rejectedToday: 2,
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Analyst Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Total Applications</h3>
          <p className="text-2xl font-bold">
            {stats.totalApplications}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Pending Reviews</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {stats.pendingReviews}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Approved Today</h3>
          <p className="text-2xl font-bold text-green-600">
            {stats.approvedToday}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Rejected Today</h3>
          <p className="text-2xl font-bold text-red-600">
            {stats.rejectedToday}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <Link
          to="/analyst/review-loans"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Review Loan Applications
        </Link>

        <Link
          to="/analyst/reports"
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
        >
          View Risk Reports
        </Link>
      </div>

      {/* Info Panel */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-2">
          Analyst Responsibilities
        </h2>
        <ul className="list-disc pl-5 text-gray-600 space-y-1">
          <li>Review submitted loan applications</li>
          <li>Analyze borrower credit risk</li>
          <li>Approve or reject loan requests</li>
          <li>Generate risk assessment reports</li>
        </ul>
      </div>
    </div>
  );
};

export default AnalystDashboard;