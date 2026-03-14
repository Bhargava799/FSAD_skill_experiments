import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ApplyLoan = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    purpose: "",
    duration: "6",
  });

  const [error, setError] = useState("");

  const interestRate = 10; // 10% yearly (example)

  const calculateTotalRepayment = () => {
    const principal = Number(formData.amount);
    const durationMonths = Number(formData.duration);

    if (!principal) return 0;

    const interest =
      (principal * interestRate * durationMonths) / (12 * 100);

    return (principal + interest).toFixed(2);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.amount || !formData.purpose) {
      setError("All fields are required.");
      return;
    }

    setError("");

    // 🔥 Replace with API call later
    console.log("Loan Application Submitted:", formData);

    alert("Loan application submitted successfully!");

    navigate("/borrower/dashboard");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Apply for a Loan
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Loan Amount */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Loan Amount ($)
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter loan amount"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Loan Purpose */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Loan Purpose
            </label>
            <textarea
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              placeholder="Describe why you need this loan"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
            />
          </div>

          {/* Loan Duration */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Duration (Months)
            </label>
            <select
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="6">6 Months</option>
              <option value="12">12 Months</option>
              <option value="24">24 Months</option>
            </select>
          </div>

          {/* Interest Preview */}
          {formData.amount && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                Interest Rate: {interestRate}% per year
              </p>
              <p className="font-semibold">
                Total Repayment: ${calculateTotalRepayment()}
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyLoan;