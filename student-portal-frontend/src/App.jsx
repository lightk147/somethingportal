import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

// Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Dashboard from "./pages/student/StudentDashboard";
import PayTuition from "./pages/student/PayTuition";
import PaymentHistory from "./pages/student/PaymentHistory";

const App = () => {
  const { student } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={!student ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/signup" element={!student ? <Signup /> : <Navigate to="/dashboard" />} />

        {/* Protected Routes (require login) */}
        <Route path="/dashboard" element={student ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/pay-tuition" element={student ? <PayTuition /> : <Navigate to="/login" />} />
        <Route path="/payment-history" element={student ? <PaymentHistory /> : <Navigate to="/login" />} />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
