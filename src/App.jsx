import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation} from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ListingsPage from "./pages/ListingsPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import AuthPage from "./pages/AuthPage";
import OwnerDashboard from "./pages/OwnerDashboard";
import PostPropertyPage from "./pages/PostPropertyPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminReviewPage from "./pages/AdminReviewPage";
import AboutPage from "./pages/AboutUsPage";
import ContactPage from "./pages/ContactPage";
import CustomerDashboard from "./pages/CustomerDashboard";
import SavedPropertiesPage from "./pages/SavedPropertiesPage";
import Footer from "./components/Footer";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import "./App.css";

function RoleRoutes() {
  const { currentUser } = useApp();
  const Location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [Location.pathname]);

  const getRoleHome = () => {
    if (!currentUser) return "/";
    if (currentUser.role === "admin") return "/admin/dashboard";
    if (currentUser.role === "owner") return "/owner/dashboard";
    return "/home";
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {currentUser && <Navbar />}

      <main className="w-full flex-1">
        <Routes>
          {/* Default landing route is ALWAYS the Login Page */}
          <Route
            path="/"
            element={currentUser ? <Navigate to={getRoleHome()} replace /> : <AuthPage />}
          />
          <Route
            path="/auth"
            element={currentUser ? <Navigate to={getRoleHome()} replace /> : <AuthPage />}
          />

          {/* 1. CUSTOMER SCREENS */}
          <Route
            path="/home"
            element={
              currentUser?.role === "customer" ? (
                <HomePage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/properties"
            element={
              currentUser?.role === "customer" ? (
                <ListingsPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/property/:id"
            element={
              currentUser?.role === "customer" ? (
                <PropertyDetailPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/customer/dashboard"
            element={
              currentUser?.role === "customer" ? (
                <CustomerDashboard />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/about"
            element={
              currentUser?.role === "customer" ? (
                <AboutPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/contact"
            element={
              currentUser?.role === "customer" ? (
                <ContactPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />

          {/* ADD THIS ROUTE HERE */}
          <Route
            path="/saved-properties"
            element={
              currentUser?.role === "customer" ? (
                <SavedPropertiesPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />

          {/* 2. LAND OWNER SCREENS */}
          <Route
            path="/owner/dashboard"
            element={
              currentUser?.role === "owner" ? (
                <OwnerDashboard />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/owner/post-property"
            element={
              currentUser?.role === "owner" ? (
                <PostPropertyPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />

          {/* 3. ADMIN SCREENS */}
          <Route
            path="/admin/dashboard"
            element={
              currentUser?.role === "admin" ? (
                <AdminDashboard />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />
          <Route
            path="/admin/review/:id"
            element={
              currentUser?.role === "admin" ? (
                <AdminReviewPage />
              ) : (
                <Navigate to={getRoleHome()} replace />
              )
            }
          />

          {/* Privacy & Terms — placed at the very end, before Fallback */}
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to={getRoleHome()} replace />} />
        </Routes>
      </main>
        {Location.pathname !== "/" && Location.pathname !== "/auth" && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <RoleRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
