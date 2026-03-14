import React from "react";

const PaymentTable = ({ payments }) => {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Payment Schedule</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>EMI No.</th>
            <th style={styles.th}>Principal</th>
            <th style={styles.th}>Interest</th>
            <th style={styles.th}>Total EMI</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {payments && payments.length > 0 ? (
            payments.map((payment, index) => (
              <tr key={index}>
                <td style={styles.td}>{payment.emiNumber}</td>
                <td style={styles.td}>₹{payment.principal}</td>
                <td style={styles.td}>₹{payment.interest}</td>
                <td style={styles.td}>₹{payment.total}</td>
                <td style={getStatusStyle(payment.status)}>
                  {payment.status}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={styles.noData}>
                No payment data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const getStatusStyle = (status) => {
  return {
    padding: "6px",
    color:
      status === "Paid"
        ? "green"
        : status === "Pending"
        ? "orange"
        : "red",
  };
};

const styles = {
  container: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "15px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    borderBottom: "1px solid #ccc",
    padding: "10px",
    textAlign: "left",
    backgroundColor: "#f8fafc",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  noData: {
    textAlign: "center",
    padding: "15px",
    color: "gray",
  },
};

export default PaymentTable;