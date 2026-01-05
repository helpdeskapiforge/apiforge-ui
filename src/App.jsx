import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import MainLayout from "./layout/MainLayout";
import RequestHub from "./pages/RequestHub";
import History from "./pages/History";
import MockServer from "./pages/MockServer";
import Logs from "./pages/Logs";
import Settings from "./pages/Settings";
import Environments from "./pages/Environments";

import ProtectedRoute from "./routes/ProtectedRoute";
import AuthRoute from "./routes/AuthRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ROUTES ================= */}
        <Route element={<AuthRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* ================= PROTECTED APP ================= */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<MainLayout />}>

            {/* Default */}
            <Route index element={<Navigate to="/request-hub" replace />} />

            {/* Core */}
            <Route path="request-hub" element={<RequestHub />} />
            <Route path="environments" element={<Environments />} />
            <Route path="mock-server" element={<MockServer />} />
            <Route path="logs" element={<Logs />} />
            <Route path="history" element={<History />} />
            <Route path="settings" element={<Settings />} />

          </Route>
        </Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
