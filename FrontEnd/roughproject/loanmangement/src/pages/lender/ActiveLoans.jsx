import React from "react";
import DashboardLayout from "../../components/DashboardLayout";
import LoanCard from "../../components/LoanCard";

const ActiveLoans = () => {
  const handleLogout = () => {
    console.log("Lender Logged Out");
  };

  const activeLoans = [
    {
      id: 1,
      amount: 75000,
      interestRate: 11,
      duration: 18,
      status: "Approved",
    },
    {
      id: 2,
      amount: 120000,
      interestRate: 13,
      duration: 24,
      status: "Approved",
    },
  ];

  const handleView = (loanId) => {
    console.log("Viewing loan:", loanId);
  };

  return (
    <DashboardLayout userRole="lender" onLogout={handleLogout}>
      <h2 style={styles.heading}>Active Loans</h2>

      <div style={styles.loanContainer}>
        {activeLoans.map((loan) => (
          <LoanCard
            key={loan.id}
            amount={loan.amount}
            interestRate={loan.interestRate}
            duration={loan.duration}
            status={loan.status}
            actionLabel="View Details"
            onAction={() => handleView(loan.id)}
          />
        ))}
      </div>
    </DashboardLayout>
  );
};

const styles = {
  heading: {
    marginBottom: "20px",
  },
  loanContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
};

export default ActiveLoans;