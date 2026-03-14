import React from "react";

const Reports = () => {
  // Dummy analytics data (replace with API later)
  const reportData = {
    totalApplications: 320,
    approved: 210,
    rejected: 70,
    pending: 40,
    highRisk: 35,
    mediumRisk: 120,
    lowRisk: 165,
  };

  const approvalRate = (
    (reportData.approved / reportData.totalApplications) *
    100
  ).toFixed(1);

  const rejectionRate = (
    (reportData.rejected / reportData.totalApplications) *
    100
  ).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Risk & Loan Reports
      </h1>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Total Applications</h3>
          <p className="text-2xl font-bold">
            {reportData.totalApplications}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Approval Rate</h3>
          <p className="text-2xl font-bold text-green-600">
            {approvalRate}%
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Rejection Rate</h3>
          <p className="text-2xl font-bold text-red-600">
            {rejectionRate}%
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Pending Reviews</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {reportData.pending}
          </p>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">
          Risk Distribution
        </h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm">Low Risk</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{
                  width: `${
                    (reportData.lowRisk /
                      reportData.totalApplications) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>

          <div>
            <p className="text-sm">Medium Risk</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-yellow-500 h-3 rounded-full"
                style={{
                  width: `${
                    (reportData.mediumRisk /
                      reportData.totalApplications) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>

          <div>
            <p className="text-sm">High Risk</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-red-500 h-3 rounded-full"
                style={{
                  width: `${
                    (reportData.highRisk /
                      reportData.totalApplications) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights Panel */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-2">
          Key Insights
        </h2>
        <ul className="list-disc pl-5 text-gray-600 space-y-1">
          <li>
            Approval rate is currently {approvalRate}%, indicating
            stable credit performance.
          </li>
          <li>
            High-risk applications account for{" "}
            {(
              (reportData.highRisk /
                reportData.totalApplications) *
              100
            ).toFixed(1)}
            % of total submissions.
          </li>
          <li>
            Most applications fall into the low to medium risk
            category.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Reports;