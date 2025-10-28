import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AdminHome from "./pages/admin/Home";
import AdminLogin from "./pages/admin/Login";
import ProtectedRoute from "./components/ProtectedRoutes";

const App = () => {
  return (
    <div className="App">
      <Routes>
        {/* Admin Login */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Admin Protected Route */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminHome />
            </ProtectedRoute>
          }
        />

        {/*  Default redirect to Admin Login */}
        <Route path="/" element={<Navigate to="/admin-login" replace />} />

        {/*  404 fallback */}
        <Route path="*" element={<Navigate to="/admin-login" replace />} />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default App;
