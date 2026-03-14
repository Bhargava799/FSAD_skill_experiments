import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const LoanRequests = () => {
  const handleLogout = () => {
    console.log("Lender Logged Out");
  };

  const [requests, setRequests] = useState([
    {
      id: 1,
      borrower: "Arjun Rao",
      amount: 50000,
      duration: 12,
      status: "Pending",
    },
    {
      id: 2,
      borrower: "Priya Singh",
      amount: 80000,
      duration: 18,
      status: "Pending",
    },
  ]);

  const handleDecision = (id, decision) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, status: decision } : req
    );
    setRequests(updated);
  };

  return (
    <DashboardLayout userRole="lender" onLogout={handleLogout}>
      <h2 style={styles.heading}>Loan Requests</h2>

      <div style={styles.container}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Borrower</th>
              <th style={styles.th}>Amount (₹)</th>
              <th style={styles.th}>Duration (Months)</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td style={styles.td}>{req.borrower}</td>
                <td style={styles.td}>₹{req.amount}</td>
                <td style={styles.td}>{req.duration}</td>
                <td style={getStatusStyle(req.status)}>
                  {req.status}
                </td>
                <td style={styles.td}>
                  {req.status === "Pending" ? (
                    <>
                      <button
                        style={styles.approveBtn}
                        onClick={() =>
                          handleDecision(req.id, "Approved")
                        }
                      >
                        Approve
                      </button>

                      <button
                        style={styles.rejectBtn}
                        onClick={() =>
                          handleDecision(req.id, "Rejected")
                        }
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

const getStatusStyle = (status) => ({
  padding: "8px",
  color:
    status === "Approved"
      ? "green"
      : status === "Rejected"
      ? "red"
      : "orange",
});

const styles = {
  heading: {
    marginBottom: "20px",
  },
  container: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "10px",
    borderBottom: "1px solid #ccc",
    backgroundColor: "#f8fafc",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  approveBtn: {
    marginRight: "8px",
    padding: "6px 10px",
    border: "none",
    backgroundColor: "#16a34a",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
  },
  rejectBtn: {
    padding: "6px 10px",
    border: "none",
    backgroundColor: "#dc2626",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default LoanRequests;