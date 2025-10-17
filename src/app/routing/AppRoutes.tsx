import { Routes, Route } from "react-router-dom";
import { UsersPage } from "../pages/UserPage";
import { Login } from "../modules/auth/components/Login";
import { Register } from "../modules/auth/components/Registration";
import { PrivateRoutes } from "./PrivateRoutes";
import Dashboard from "../pages/Dashboard";
import { ChangePassword } from "../modules/auth/components/ChangePassword";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Private routes */}
      <Route element={<PrivateRoutes />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/change-password" element={<ChangePassword />} />

      </Route>
    </Routes>
  );
}
