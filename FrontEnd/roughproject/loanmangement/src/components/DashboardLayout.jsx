import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const DashboardLayout = ({ userRole, children, onLogout }) => {
  return (
    <div style={styles.container}>
      {/* Top Navbar */}
      <Navbar userRole={userRole} onLogout={onLogout} />

      {/* Body Section */}
      <div style={styles.body}>
        <Sidebar userRole={userRole} />

        {/* Main Content Area */}
        <div style={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
  },
  body: {
    display: "flex",
  },
  content: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#f1f5f9",
    minHeight: "calc(100vh - 60px)",
  },
};

export default DashboardLayout;