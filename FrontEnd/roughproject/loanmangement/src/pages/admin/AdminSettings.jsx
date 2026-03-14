import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const AdminSettings = () => {
  const handleLogout = () => {
    console.log("Admin Logged Out");
  };

  const [settings, setSettings] = useState({
    maxInterestRate: 20,
    maxLoanDuration: 60,
    maintenanceMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    console.log("Settings Saved:", settings);
    alert("Settings Saved Successfully!");
  };

  return (
    <DashboardLayout userRole="admin" onLogout={handleLogout}>
      <h2 style={styles.heading}>Admin Settings</h2>

      <div style={styles.container}>
        <div style={styles.field}>
          <label>Maximum Interest Rate (%)</label>
          <input
            type="number"
            name="maxInterestRate"
            value={settings.maxInterestRate}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Maximum Loan Duration (Months)</label>
          <input
            type="number"
            name="maxLoanDuration"
            value={settings.maxLoanDuration}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.checkboxField}>
          <input
            type="checkbox"
            name="maintenanceMode"
            checked={settings.maintenanceMode}
            onChange={handleChange}
          />
          <label style={{ marginLeft: "8px" }}>
            Enable Maintenance Mode
          </label>
        </div>

        <button style={styles.button} onClick={handleSave}>
          Save Settings
        </button>
      </div>
    </DashboardLayout>
  );
};

const styles = {
  heading: {
    marginBottom: "20px",
  },
  container: {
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
  checkboxField: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
  },
  button: {
    padding: "8px 12px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default AdminSettings;