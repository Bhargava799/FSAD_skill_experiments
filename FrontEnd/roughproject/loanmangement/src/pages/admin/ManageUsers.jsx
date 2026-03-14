import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const ManageUsers = () => {
  const handleLogout = () => {
    console.log("Admin Logged Out");
  };

  const [users, setUsers] = useState([
    { id: 1, name: "Ravi Kumar", role: "lender", status: "Active" },
    { id: 2, name: "Sneha Reddy", role: "borrower", status: "Active" },
    { id: 3, name: "Amit Sharma", role: "analyst", status: "Blocked" },
  ]);

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status: user.status === "Active" ? "Blocked" : "Active",
          }
        : user
    );
    setUsers(updatedUsers);
  };

  return (
    <DashboardLayout userRole="admin" onLogout={handleLogout}>
      <h2 style={styles.heading}>Manage Users</h2>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={styles.td}>{user.name}</td>
                <td style={styles.td}>{user.role}</td>
                <td style={getStatusStyle(user.status)}>
                  {user.status}
                </td>
                <td style={styles.td}>
                  <button
                    style={styles.button}
                    onClick={() => toggleStatus(user.id)}
                  >
                    {user.status === "Active" ? "Block" : "Unblock"}
                  </button>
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
  color: status === "Active" ? "green" : "red",
});

const styles = {
  heading: {
    marginBottom: "20px",
  },
  tableContainer: {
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
  button: {
    padding: "6px 10px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default ManageUsers;