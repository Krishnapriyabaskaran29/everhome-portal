import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ShieldCheck,
  UserCheck,
  Building2,
  ArrowLeftRight,
  ArrowUpRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const HERO_HOUSE_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85";

const ROLE_META = {
  customer: {
    label: "Customer / Tenant",
    shortLabel: "Customer",
    icon: UserCheck,
    emailPlaceholder: "customer@example.com",
    hint: "Explore verified rental homes, hostels & bachelor sharing rooms.",
  },
  owner: {
    label: "Land Owner / Hostel",
    shortLabel: "Land Owner",
    icon: Building2,
    emailPlaceholder: "owner@example.com",
    hint: "Upload Patta / hostel certificates & track verification status.",
  },
  admin: {
    label: "Admin Verification Officer",
    shortLabel: "Admin",
    icon: ShieldCheck,
    emailPlaceholder: "admin@everhome.in",
    hint: "Inspect documents & addresses to approve verified badges.",
  },
};

export default function AuthPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.redirectTo;

  const [isRegister, setIsRegister] = useState(false);
  // null = show all 3 role pills; once picked ("customer" | "owner" | "admin"), hide the others
  const [selectedRole, setSelectedRole] = useState(null);
  const [showAuthCard, setShowAuthCard] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const activeRole = selectedRole || "customer";
  const activeMeta = ROLE_META[activeRole];
  const ActiveIcon = activeMeta.icon;

  const goAfterLogin = (roleKey) => {
    if (roleKey === "admin") {
      navigate("/admin/dashboard");
    } else if (roleKey === "owner") {
      navigate("/owner/dashboard");
    } else {
      navigate(redirectTo || "/home");
    }
  };

  const handleChooseRole = (roleKey) => {
    setSelectedRole(roleKey);
    if (roleKey === "admin") setIsRegister(false);
    setShowAuthCard(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userObj = {
      id:
        activeRole === "owner"
          ? "owner-1"
          : activeRole === "admin"
          ? "admin-1"
          : `cust-${Date.now()}`,
      name:
        name.trim() ||
        (activeRole === "owner"
          ? "Sundar Raj"
          : activeRole === "admin"
          ? "Admin Officer"
          : "Priya"),
      phone: phone.trim() || "9840123456",
      email: email.trim() || activeMeta.emailPlaceholder,
      role: activeRole,
    };
    loginUser(userObj);
    goAfterLogin(activeRole);
  };

  const quickLogin = (roleKey) => {
    if (roleKey === "admin") {
      loginUser({ id: "admin-1", name: "Admin Officer", role: "admin" });
    } else if (roleKey === "owner") {
      loginUser({ id: "owner-1", name: "Sundar Raj", phone: "9840123456", role: "owner" });
    } else {
      loginUser({ id: "cust-1", name: "Priya", phone: "9876500000", role: "customer" });
    }
    goAfterLogin(roleKey);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#d6cfc0] text-[#1c1b18] overflow-x-hidden flex flex-col justify-between">
      {/* Main Editorial Hero Composition */}
      <section className="relative w-full flex-1 flex flex-col justify-end pt-6 md:pt-10">
        {/* Oversized Background Display Wordmark */}
        <div className="w-full px-4 md:px-10 select-none pointer-events-none">
          <h1
            className="text-[16vw] sm:text-[14.5vw] lg:text-[13.5vw] font-bold tracking-[-0.04em] leading-[0.86] text-[#cbc2b0] text-center"
            style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
          >
            Everhome
          </h1>
        </div>

        {/* Layered Architectural House Image + Overlapping Display Headline + Role Controls */}
        <div className="relative -mt-6 sm:-mt-12 md:-mt-16 w-full px-4 md:px-10 pb-8">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(20,18,14,0.45)] min-h-[500px] md:min-h-[580px] flex flex-col justify-between p-6 md:p-10">
            {/* Background House Photo */}
            <img
              src={HERO_HOUSE_IMAGE}
              alt="Modern architectural residence and stays"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* Warm Atmospheric Gradient for Crisp Typography Contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(214,207,192,0.18) 0%, rgba(18,17,15,0.28) 45%, rgba(15,14,12,0.82) 100%)",
              }}
            />

            {/* Top Row Inside Hero: Single-Role Selector (Hides Other Roles Once Chosen) */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              {!selectedRole ? (
                <div className="flex flex-wrap items-center gap-2.5 bg-[#1c1b18]/75 backdrop-blur-md p-2 rounded-2xl border border-white/15">
                  {["customer", "owner", "admin"].map((roleKey) => {
                    const meta = ROLE_META[roleKey];
                    const Icon = meta.icon;
                    return (
                      <button
                        key={roleKey}
                        type="button"
                        onClick={() => handleChooseRole(roleKey)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-[#1c1b18] text-xs font-extrabold shadow-sm transition hover:-translate-y-0.5"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{meta.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="inline-flex items-center gap-3 bg-[#1c1b18]/85 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl border border-white/20">
                  <ActiveIcon className="w-4 h-4 text-[#d6cfc0]" />
                  <span className="text-xs font-bold">{activeMeta.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole(null);
                      setShowAuthCard(false);
                      setShowPassword(false);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-bold transition"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Switch Role</span>
                  </button>
                </div>
              )}

              {selectedRole && (
                <button
                  type="button"
                  onClick={() => quickLogin(selectedRole)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#d6cfc0] hover:bg-white text-[#1c1b18] text-xs font-extrabold shadow-md transition"
                >
                  <span>Enter as {activeMeta.shortLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Bottom Row Inside Hero: Left Login Drawer (When Role Selected) + Right Editorial Display Headline */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pt-10">
              {/* Compact Login / Register Card for the Chosen Role Only */}
              <div className="lg:col-span-5">
                {showAuthCard && (
                  <div className="w-full rounded-2xl bg-[#f5f2eb]/95 backdrop-blur-xl text-[#1c1b18] p-5 md:p-6 shadow-2xl border border-white/60 space-y-4">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#1c1b18]">
                        {isRegister
                          ? `Register (${activeMeta.shortLabel})`
                          : `${activeMeta.shortLabel} Login`}
                      </h2>
                      <p className="text-[11px] text-[#4a4740]">{activeMeta.hint}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      {isRegister && activeRole !== "admin" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full Name"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#1c1b18]/20 text-xs"
                          />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Phone Number"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#1c1b18]/20 text-xs"
                          />
                        </div>
                      )}

                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={activeMeta.emailPlaceholder}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#1c1b18]/20 text-xs"
                      />

                      {/* Password Field with Eye Show/Hide Toggle */}
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Password"
                          className="w-full pl-3 pr-10 py-2 rounded-xl bg-white border border-[#1c1b18]/20 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="absolute inset-y-0 right-0 px-3 flex items-center text-[#524e46] hover:text-[#1c1b18] transition"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-[#1c1b18] hover:bg-black text-[#f5f2eb] font-bold text-xs transition"
                      >
                        {isRegister
                          ? `Create ${activeMeta.shortLabel} Account`
                          : `Continue as ${activeMeta.shortLabel}`}
                      </button>
                    </form>

                    {activeRole !== "admin" && (
                      <div className="text-[11px] text-[#4a4740] flex items-center justify-between pt-1">
                        <span>{isRegister ? "Already registered?" : "New user?"}</span>
                        <button
                          type="button"
                          onClick={() => setIsRegister(!isRegister)}
                          className="font-bold text-[#1c1b18] underline"
                        >
                          {isRegister ? "Login" : "Register"}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bold Overlapping Editorial Display Headline for Rental Homes, Hostels & Bachelor Rooms */}
              <div
                className={`${
                  showAuthCard ? "lg:col-span-7" : "lg:col-span-12"
                } text-left lg:text-right`}
              >
                <h2
                  className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-[-0.035em] leading-[0.98] drop-shadow-md"
                  style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
                >
                  Homes,
                  <br />
                  hostels &amp;
                  <br />
                  rooms made
                  <br />
                  for every stay
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}