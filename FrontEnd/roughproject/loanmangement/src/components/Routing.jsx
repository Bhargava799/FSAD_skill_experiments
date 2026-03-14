import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "../pages/Landing";

// Admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import AdminSettings from "../pages/admin/AdminSettings";

// Lender
import LenderDashboard from "../pages/lender/LenderDashboard";
import CreateLoan from "../pages/lender/CreateLoan";
import LoanRequests from "../pages/lender/LoanRequests";

// Borrower
import BorrowerDashboard from "../pages/borrower/BorrowerDashboard";
import ApplyLoan from "../pages/borrower/ApplyLoan";

// Analyst
import AnalystDashboard from "../pages/analyst/AnalystDashboard";
import Reports from "../pages/analyst/Reports";

const Routing = () => {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Landing />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/manage-users" element={<ManageUsers />} />
      <Route path="/admin/settings" element={<AdminSettings />} />

      {/* Lender */}
      <Route path="/lender" element={<LenderDashboard />} />
      <Route path="/lender/create-loan" element={<CreateLoan />} />
      <Route path="/lender/requests" element={<LoanRequests />} />

      {/* Borrower */}
      <Route path="/borrower" element={<BorrowerDashboard />} />
      <Route path="/borrower/apply" element={<ApplyLoan />} />

      {/* Analyst */}
      <Route path="/analyst" element={<AnalystDashboard />} />
      <Route path="/analyst/reports" element={<Reports />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
};

export default Routing;