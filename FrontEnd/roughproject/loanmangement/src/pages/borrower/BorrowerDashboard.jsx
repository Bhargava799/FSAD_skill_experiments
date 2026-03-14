import React from "react";
import { Link } from "react-router-dom";

const BorrowerDashboard = () => {
  // Dummy data (later replace with API data)
  const stats = {
    totalLoans: 5,
    activeLoans: 2,
    pendingRequests: 1,
  };

  const recentLoans = [
    {
      id: 1,
      amount: 5000,
      status: "Approved",
      date: "2025-02-10",
    },
    {
      id: 2,
      amount: 3000,
      status: "Pending",
      date: "2025-02-15",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold text-gray-800">
        Borrower Dashboard
      </h1>

      {/* Stats Section */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Total Loans</h3>
          <p className="text-2xl font-bold">{stats.totalLoans}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Active Loans</h3>
          <p className="text-2xl font-bold text-green-600">
            {stats.activeLoans}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Pending Requests</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {stats.pendingRequests}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <Link
          to="/borrower/apply-loan"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Apply for Loan
        </Link>

        <Link
          to="/borrower/profile"
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
        >
          View Profile
        </Link>
      </div>

      {/* Recent Loans */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Loans</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Loan ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {recentLoans.map((loan) => (
              <tr key={loan.id} className="border-b hover:bg-gray-50">
                <td className="py-2">#{loan.id}</td>
                <td>${loan.amount}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      loan.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {loan.status}
                  </span>
                </td>
                <td>{loan.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BorrowerDashboard;