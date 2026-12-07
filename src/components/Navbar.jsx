import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShieldCheck, Building2, LogOut, Search, PlusCircle, Heart } from "lucide-react";
import { useApp } from "../context/AppContext";
import EverHomeLogo from "./EverHomeLogo";

export default function Navbar() {
  const { currentUser, logoutUser, isUploadEnabled, savedProperties  } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  if (!currentUser) return null;

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const roleHome =
    currentUser.role === "admin"
      ? "/admin/dashboard"
      : currentUser.role === "owner"
      ? "/owner/dashboard"
      : "/home";

  const isHomeHero = location.pathname === "/home";

  return (
    <header
      className={`w-full z-30 transition ${
        isHomeHero
          ? "fixed top-0 inset-x-0 bg-[#8c8478]/45 backdrop-blur-md border-b border-white/15 text-[#191815]"
          : "sticky top-0 bg-[#f4f1ea]/85 backdrop-blur-md border-b border-[#191815]/10 text-[#191815]"
      }`}
    >
      <div className="w-full h-16 flex items-stretch justify-between">
        {/* Left side: EverHome Logo + Role Badge */}
        <div className="w-full lg:w-[48%] px-6 lg:px-10 flex items-center justify-between lg:justify-start gap-3 bg-white/65 backdrop-blur-md">
          <Link to={roleHome} className="shrink-0">
            <EverHomeLogo />
          </Link>

          {currentUser.role === "customer" && (
            <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#191815]/10 text-[#191815] text-[11px] font-medium">
              Customer Portal
            </span>
          )}
          {currentUser.role === "owner" && (
            <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full bg-amber-900/15 text-amber-950 text-[11px] font-medium">
              Land Owner Portal
            </span>
          )}
          {currentUser.role === "admin" && (
            <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full bg-emerald-900/15 text-emerald-950 text-[11px] font-medium">
              Admin Verification
            </span>
          )}
        </div>

        {/* Right side: Navigation Links + User + Logout */}
        <nav className="hidden lg:flex lg:w-[52%] px-6 xl:px-10 items-center justify-end gap-4 xl:gap-5 text-xs xl:text-[13px] font-medium bg-[#8c8478]/85 backdrop-blur-md text-[#191815]">
          {currentUser.role === "customer" && (
            <>
              <Link
                to="/home"
                className="whitespace-nowrap shrink-0 text-[#f5f2eb] hover:text-white transition"
              >
                Home
              </Link>
              <Link
                to="/properties"
                className="whitespace-nowrap shrink-0 text-[#f5f2eb] hover:text-white transition inline-flex items-center gap-1"
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Listings</span>
              </Link>
              <Link
                to="/about"
                className="whitespace-nowrap shrink-0 text-[#f5f2eb] hover:text-white transition"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="whitespace-nowrap shrink-0 text-[#f5f2eb] hover:text-white transition"
              >
                Contact
              </Link>

              <Link to="/saved-properties" className="text-[#f5f2eb] hover:text-white transition flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" />
                <span>Saved ({savedProperties?.length || 0})</span>
              </Link>
            </>
          )}

          {currentUser.role === "owner" && (
            <>
              <Link
                to="/owner/dashboard"
                className="whitespace-nowrap shrink-0 text-[#f5f2eb] hover:text-white transition inline-flex items-center gap-1"
              >
                <Building2 className="w-4 h-4 shrink-0" />
                <span>My Properties</span>
              </Link>
              <Link
                to="/properties"
                className="whitespace-nowrap shrink-0 text-[#f5f2eb] hover:text-white transition inline-flex items-center gap-1"
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Listings</span>
              </Link>
            </>
          )}

          {currentUser.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full bg-[#191815] text-[#f5f2eb] text-xs font-medium inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verification Queue</span>
            </Link>
          )}

          <span className="whitespace-nowrap shrink-0 text-xs text-[#f5f2eb]/90 border-l border-[#f5f2eb]/25 pl-4">
            Hi, <strong className="font-semibold text-white">{currentUser.name}</strong>
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
