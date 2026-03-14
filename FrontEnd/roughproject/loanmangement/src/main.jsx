import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { LoanProvider } from "./context/LoanContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <LoanProvider>
        <App />
      </LoanProvider>
    </AuthProvider>
  </StrictMode>
);