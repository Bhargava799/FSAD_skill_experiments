import React from "react";
import DashboardLayout from "../../components/DashboardLayout";
import LoanCard from "../../components/LoanCard";

const LenderDashboard = () => {
  const handleLogout = () => {
    console.log("Lender Logged Out");
  };

  return (
    <DashboardLayout userRole="lender" onLogout={handleLogout}>
      <h2 style={styles.heading}>Lender Dashboard</h2>

      {/* Stats Section */}
      <div style={styles.statsContainer}>
        <div style={styles.statBox}>
          <h4>Total Amount Lent</h4>
          <p>₹5,00,000</p>
        </div>

        <div style={styles.statBox}>
          <h4>Active Loans</h4>
          <p>8</p>
        </div>

        <div style={styles.statBox}>
          <h4>Pending Requests</h4>
          <p>3</p>
        </div>

        <div style={styles.statBox}>
          <h4>EMI Collected This Month</h4>
          <p>₹45,000</p>
        </div>
      </div>

      {/* Active Loans Section */}
      <h3 style={{ marginTop: "30px" }}>Active Loans</h3>

      <div style={styles.loanContainer}>
        <LoanCard
          amount={75000}
          interestRate={11}
          duration={18}
          status="Approved"
        />

        <LoanCard
          amount={120000}
          interestRate={13}
          duration={24}
          status="Approved"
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
    width: "220px",
  },
  loanContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "15px",
  },
};

export default LenderDashboard;