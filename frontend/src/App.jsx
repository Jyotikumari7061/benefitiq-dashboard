import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import AppShell from "@/components/layout/AppShell";
import LoginPage from "@/pages/LoginPage";
import OverviewPage from "@/pages/OverviewPage";
import PartnersPage from "@/pages/PartnersPage";
import SegmentsPage from "@/pages/SegmentsPage";
import NegotiatePage from "@/pages/NegotiatePage";
import MerchantsPage from "@/pages/MerchantsPage";
import RecommendationsPage from "@/pages/RecommendationsPage";

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/overview" replace />} />
        <Route path="overview"         element={<OverviewPage />} />
        <Route path="partners"         element={<PartnersPage />} />
        <Route path="segments"         element={<SegmentsPage />} />
        <Route path="negotiate"        element={<NegotiatePage />} />
        <Route path="merchants"        element={<MerchantsPage />} />
        <Route path="recommendations"  element={<RecommendationsPage />} />
      </Route>
    </Routes>
  );
}
