// import { Link, useNavigate } from "react-router-dom";
// import { Home, ShieldCheck, Building2, LogOut, PlusCircle, Search } from "lucide-react";
// import { useApp } from "../context/AppContext";

// export default function Navbar() {
//   const { currentUser, logoutUser, isUploadEnabled } = useApp();
//   const navigate = useNavigate();

//   // Hide Navbar on the Login screen
//   if (!currentUser) return null;

//   const handleLogout = () => {
//     logoutUser();
//     navigate("/");
//   };

//   // Logo click goes to the logged-in role's own home screen
//   const roleHome =
//     currentUser.role === "admin"
//       ? "/admin/dashboard"
//       : currentUser.role === "owner"
//       ? "/owner/dashboard"
//       : "/home";

//   return (
//     <header className="w-full sticky top-0 z-30 bg-white border-b border-slate-200">
//       <div className="w-full px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
//         {/* Brand + Active Role Pill */}
//         <div className="flex items-center gap-3">
//           <Link to={roleHome} className="flex items-center gap-2 font-extrabold text-slate-900 text-lg">
//             <Home className="w-5 h-5 text-indigo-600" />
//             <span>TN Stay &amp; Property</span>
//           </Link>

//           {currentUser.role === "customer" && (
//             <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">
//               Customer Portal
//             </span>
//           )}
//           {currentUser.role === "owner" && (
//             <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-bold">
//               Land Owner Portal
//             </span>
//           )}
//           {currentUser.role === "admin" && (
//             <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold">
//               Admin Verification Portal
//             </span>
//           )}
//         </div>

//         <nav className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-semibold">
//           {/* 1. CUSTOMER NAVIGATION */}
//           {currentUser.role === "customer" && (
//             <>
//               <Link to="/home" className="text-slate-600 hover:text-slate-900">
//                 Home
//               </Link>
//               <Link to="/properties" className="text-slate-600 hover:text-slate-900 flex items-center gap-1">
//                 <Search className="w-3.5 h-3.5" />
//                 <span>Listings</span>
//               </Link>
//               <Link to="/about" className="text-slate-600 hover:text-slate-900">
//                 About Us
//               </Link>
//               <Link to="/contact" className="text-slate-600 hover:text-slate-900">
//                 Contact
//               </Link>
//             </>
//           )}

//           {/* 2. LAND OWNER NAVIGATION */}
//           {currentUser.role === "owner" && (
//             <>
//               <Link
//                 to="/owner/dashboard"
//                 className="text-slate-700 hover:text-indigo-700 flex items-center gap-1"
//               >
//                 <Building2 className="w-4 h-4 text-indigo-600" />
//                 <span>My Properties</span>
//               </Link>
//               {isUploadEnabled && (
//                 <Link
//                   to="/owner/post-property"
//                   className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
//                 >
//                   <PlusCircle className="w-3.5 h-3.5" />
//                   <span>Upload Property</span>
//                 </Link>
//               )}
//             </>
//           )}

//           {/* 3. ADMIN NAVIGATION */}
//           {currentUser.role === "admin" && (
//             <Link
//               to="/admin/dashboard"
//               className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5"
//             >
//               <ShieldCheck className="w-4 h-4" />
//               <span>Verification Queue</span>
//             </Link>
//           )}

//           {/* Logged-in User + Logout */}
//           <span className="hidden md:inline text-xs text-slate-500 border-l border-slate-200 pl-4">
//             Hi, <strong className="text-slate-800">{currentUser.name}</strong>
//           </span>
//           <button
//             type="button"
//             onClick={handleLogout}
//             className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
//           >
//             <LogOut className="w-3.5 h-3.5" />
//             <span>Logout</span>
//           </button>
//         </nav>
//       </div>
//     </header>
//   );
// }


import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShieldCheck, Building2, LogOut, PlusCircle, Search } from "lucide-react";
import { useApp } from "../context/AppContext";
import EverHomeLogo from "./EverHomeLogo";

export default function Navbar() {
  const { currentUser, logoutUser, isUploadEnabled } = useApp();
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
        <div className="w-full lg:w-[58%] px-6 lg:px-10 flex items-center justify-between lg:justify-start gap-3 bg-white/65 backdrop-blur-md">
          <Link to={roleHome}>
            <EverHomeLogo />
          </Link>

          {currentUser.role === "customer" && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#191815]/10 text-[#191815] text-[11px] font-medium">
              Customer Portal
            </span>
          )}
          {currentUser.role === "owner" && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-900/15 text-amber-950 text-[11px] font-medium">
              Land Owner Portal
            </span>
          )}
          {currentUser.role === "admin" && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-900/15 text-emerald-950 text-[11px] font-medium">
              Admin Verification
            </span>
          )}
        </div>

        {/* Right side: Navigation Links + User + Logout */}
        <nav className="hidden lg:flex lg:w-[42%] px-8 xl:px-12 items-center justify-end gap-5 text-xs xl:text-sm font-medium bg-[#8c8478]/85 backdrop-blur-md text-[#191815]">
          {currentUser.role === "customer" && (
            <>
              <Link to="/home" className="text-[#f5f2eb] hover:text-white transition">
                Home
              </Link>
              <Link
                to="/properties"
                className="text-[#f5f2eb] hover:text-white transition flex items-center gap-1"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Listings</span>
              </Link>
              <Link to="/about" className="text-[#f5f2eb] hover:text-white transition">
                About Us
              </Link>
              <Link to="/contact" className="text-[#f5f2eb] hover:text-white transition">
                Contact
              </Link>
            </>
          )}

          {currentUser.role === "owner" && (
            <>
              <Link
                to="/owner/dashboard"
                className="text-[#f5f2eb] hover:text-white transition flex items-center gap-1"
              >
                <Building2 className="w-4 h-4" />
                <span>My Properties</span>
              </Link>
              {isUploadEnabled && (
                <Link
                  to="/owner/post-property"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Upload Property</span>
                </Link>
              )}
            </>
          )}

          {currentUser.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="px-3.5 py-1.5 rounded-full bg-[#191815] text-[#f5f2eb] text-xs font-medium flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verification Queue</span>
            </Link>
          )}

          <span className="text-xs text-[#f5f2eb]/90 border-l border-[#f5f2eb]/25 pl-4">
            Hi, <strong className="font-semibold text-white">{currentUser.name}</strong>
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </header>
  );
}