import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const CreateLoan = () => {
  const handleLogout = () => {
    console.log("Lender Logged Out");
  };

  const [loanData, setLoanData] = useState({
    amount: "",
    interestRate: "",
    duration: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoanData({
      ...loanData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Loan Created:", loanData);
    alert("Loan Offer Created Successfully!");
    setLoanData({
      amount: "",
      interestRate: "",
      duration: "",
    });
  };

  return (
    <DashboardLayout userRole="lender" onLogout={handleLogout}>
      <h2 style={styles.heading}>Create Loan Offer</h2>

      <form style={styles.form} onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={loanData.amount}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Interest Rate (%)</label>
          <input
            type="number"
            name="interestRate"
            value={loanData.interestRate}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Duration (Months)</label>
          <input
            type="number"
            name="duration"
            value={loanData.duration}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          Create Loan
        </button>
      </form>
    </DashboardLayout>
  );
};

const styles = {
  heading: {
    marginBottom: "20px",
  },
  form: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    maxWidth: "400px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  },
  input: {
    padding: "8px",
    marginTop: "5px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "8px 12px",
    border: "none",
    backgroundColor: "#16a34a",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default CreateLoan;