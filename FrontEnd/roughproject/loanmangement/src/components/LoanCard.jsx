import React from "react";

const LoanCard = ({
  amount,
  interestRate,
  duration,
  status,
  onAction,
  actionLabel
}) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Loan Details</h3>

      <p><strong>Amount:</strong> ₹{amount}</p>
      <p><strong>Interest Rate:</strong> {interestRate}%</p>
      <p><strong>Duration:</strong> {duration} months</p>
      <p>
        <strong>Status:</strong>{" "}
        <span style={getStatusStyle(status)}>{status}</span>
      </p>

      {actionLabel && (
        <button style={styles.button} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

const getStatusStyle = (status) => {
  switch (status) {
    case "Approved":
      return { color: "green" };
    case "Rejected":
      return { color: "red" };
    case "Pending":
      return { color: "orange" };
    default:
      return { color: "black" };
  }
};

const styles = {
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    marginBottom: "20px",
    width: "300px"
  },
  title: {
    marginBottom: "10px"
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    cursor: "pointer",
    borderRadius: "4px"
  }
};

export default LoanCard;