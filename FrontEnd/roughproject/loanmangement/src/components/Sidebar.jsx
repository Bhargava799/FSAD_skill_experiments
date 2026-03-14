import React from "react";

const Sidebar = ({ userRole }) => {
  const menuItems = {
    admin: [
      "Dashboard",
      "Manage Users",
      "Platform Settings",
    ],
    lender: [
      "Dashboard",
      "Create Loan",
      "Loan Requests",
      "Active Loans",
    ],
    borrower: [
      "Dashboard",
      "Apply Loan",
      "My Loans",
      "Payment History",
    ],
    analyst: [
      "Dashboard",
      "Reports",
      "Risk Analysis",
    ],
  };

  return (
    <div style={styles.sidebar}>
      <ul style={styles.menu}>
        {menuItems[userRole]?.map((item, index) => (
          <li key={index} style={styles.menuItem}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    backgroundColor: "#0f172a",
    color: "white",
    height: "calc(100vh - 60px)",
    paddingTop: "20px",
  },
  menu: {
    listStyle: "none",
    padding: "0",
  },
  menuItem: {
    padding: "12px 20px",
    cursor: "pointer",
  },
};

export default Sidebar;