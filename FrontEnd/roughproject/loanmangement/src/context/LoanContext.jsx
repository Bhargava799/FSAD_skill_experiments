import React, { createContext, useContext, useState } from "react";

const LoanContext = createContext();

// Custom hook
export const useLoan = () => {
  return useContext(LoanContext);
};

export const LoanProvider = ({ children }) => {
  const [loans, setLoans] = useState([
    {
      id: 1,
      borrowerId: 101,
      amount: 5000,
      duration: 12,
      status: "Pending",
      riskLevel: "Medium",
    },
    {
      id: 2,
      borrowerId: 102,
      amount: 8000,
      duration: 24,
      status: "Approved",
      riskLevel: "Low",
    },
  ]);

  // Add new loan
  const addLoan = (loanData) => {
    const newLoan = {
      id: Date.now(),
      status: "Pending",
      riskLevel: "Pending",
      ...loanData,
    };

    setLoans((prev) => [...prev, newLoan]);
  };

  // Update loan status (Approve / Reject)
  const updateLoanStatus = (loanId, newStatus, riskLevel) => {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === loanId
          ? { ...loan, status: newStatus, riskLevel }
          : loan
      )
    );
  };

  // Get loans by borrower
  const getLoansByBorrower = (borrowerId) => {
    return loans.filter((loan) => loan.borrowerId === borrowerId);
  };

  // Get pending loans
  const getPendingLoans = () => {
    return loans.filter((loan) => loan.status === "Pending");
  };

  const value = {
    loans,
    addLoan,
    updateLoanStatus,
    getLoansByBorrower,
    getPendingLoans,
  };

  return (
    <LoanContext.Provider value={value}>
      {children}
    </LoanContext.Provider>
  );
};