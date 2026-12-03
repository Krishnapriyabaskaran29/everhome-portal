import { Link } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  Search,
  Phone,
  Home,
  UserCircle,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function CustomerDashboard() {
  const { currentUser, verifiedProperties } = useApp();

  // Guard: only logged-in customers can see this page
  if (!currentUser || currentUser.role !== "customer") {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-3">
        <p className="text-slate-700 font-semibold">Customer Access Only.</p>
        <Link
          to="/auth"
          className="inline-block px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
        >
          Login as Customer
        </Link>
      </div>
    );
  }

  const featured = verifiedProperties.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* WELCOME HERO */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Customer Dashboard</span>
        </span>
        <h1 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
          <UserCircle className="w-7 h-7 text-indigo-300" />
          <span>Welcome back, {currentUser.name}!</span>
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Browse verified homes, hostels, and bachelor rooms across Tamil Nadu. Every
          listing is admin-checked and comes with real owner contact details.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
          >
            <Search className="w-4 h-4" />
            <span>Browse All Verified Listings</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold"
          >
            <Home className="w-4 h-4" />
            <span>Public Home Page</span>
          </Link>
        </div>
      </div>

      {/* QUICK STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          {
            icon: ShieldCheck,
            label: "Verified Listings",
            value: verifiedProperties.length,
          },
          { icon: Phone, label: "Owner Contacts", value: "Verified" },
          { icon: MapPin, label: "Cities Covered", value: "Tamil Nadu" },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {label}
              </div>
              <div className="text-lg font-extrabold text-slate-900">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* FEATURED VERIFIED LISTINGS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Featured Verified Listings
            </h2>
            <p className="text-xs text-slate-500">
              Only admin-verified properties with green badges shown here.
            </p>
          </div>
          <Link
            to="/properties"
            className="text-sm font-bold text-indigo-600 hover:underline"
          >
            View All ({verifiedProperties.length})
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="font-semibold text-slate-700">No verified listings yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((prop) => (
              <Link
                key={prop.id}
                to={`/property/${prop.id}`}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                <img
                  src={prop.images?.[0]}
                  alt={prop.title}
                  className="w-full h-40 object-cover bg-slate-100"
                />
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
                        {prop.category} {prop.gender ? `• ${prop.gender}` : ""}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        VERIFIED
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm line-clamp-1">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 line-clamp-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{prop.address}</span>
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-base font-extrabold text-indigo-700">
                      ₹{Number(prop.price).toLocaleString("en-IN")}
                      {prop.category !== "BUY" && (
                        <span className="text-xs font-normal text-slate-500"> / mo</span>
                      )}
                    </span>
                    <span className="text-xs font-bold text-slate-700">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}