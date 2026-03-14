import React from "react";
import DashboardLayout from "../../components/DashboardLayout";
import LoanCard from "../../components/LoanCard";

const AdminDashboard = () => {
  const handleLogout = () => {
    console.log("Admin Logged Out");
  };

  return (
    <DashboardLayout userRole="admin" onLogout={handleLogout}>
      <h2 style={styles.heading}>Admin Dashboard</h2>

      <div style={styles.statsContainer}>
        <div style={styles.statBox}>
          <h4>Total Users</h4>
          <p>120</p>
        </div>

        <div style={styles.statBox}>
          <h4>Total Loans</h4>
          <p>75</p>
        </div>

        <div style={styles.statBox}>
          <h4>Active Loans</h4>
          <p>40</p>
        </div>

        <div style={styles.statBox}>
          <h4>Pending Approvals</h4>
          <p>10</p>
        </div>
      </div>

      <h3 style={{ marginTop: "30px" }}>Recent Loans</h3>

      <div style={styles.loanContainer}>
        <LoanCard
          amount={50000}
          interestRate={10}
          duration={12}
          status="Approved"
        />

        <LoanCard
          amount={100000}
          interestRate={12}
          duration={24}
          status="Pending"
        />
      </div>
    </DashboardLayout>
  );
};

const styles = {
  heading: {
    marginBottom: "20px",
  },
  statsContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  statBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    width: "200px",
  },
  loanContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "15px",
  },
};

export default AdminDashboard;