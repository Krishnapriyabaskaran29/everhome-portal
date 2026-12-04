import { useState, useEffect } from "react";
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
import HouseImg from "../assets/House.jpg";
import HostelsImg from "../assets/Hostel.jpeg";
import BachelorImg from "../assets/Bachelor-rooms.png";

const HERO_SLIDES = [
  {
    image: HouseImg,
    alt: "Verified family rental home",
    tag: "VERIFIED RENTAL HOMES",
    lines: ["Patta-verified", "family homes", "ready for", "peaceful living"],
    subtitle: "Spacious independent houses & apartments directly from verified owners.",
  },
  {
    image: HostelsImg,
    alt: "Safe boys and girls hostels",
    tag: "VERIFIED HOSTELS & PG",
    lines: ["Safe, homely", "hostels & PGs", "built for daily", "comfort"],
    subtitle: "24/7 security, nutritious meals & Wi-Fi for students and professionals.",
  },
  {
    image: BachelorImg,
    alt: "Bachelor sharing rooms",
    tag: "BACHELOR SHARING ROOMS",
    lines: ["Flexible rooms", "for bachelors", "near work &", "metro hubs"],
    subtitle: "Furnished sharing flats with zero broker hassle and transparent rent.",
  },
];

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

const INPUT_STYLE = {
  backgroundColor: "#ffffff",
  color: "#191815",
  borderColor: "rgba(25, 24, 21, 0.35)",
};

function formatDisplayName(rawName, fallbackRole) {
  const cleaned = (rawName || "")
    .split("@")[0]
    .replace(/[._-]+/g, " ")
    .trim();
  if (cleaned) {
    return cleaned
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  return fallbackRole === "admin"
    ? "Admin"
    : fallbackRole === "owner"
    ? "Owner"
    : "User";
}

export default function AuthPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.redirectTo;

  const [isRegister, setIsRegister] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showAuthCard, setShowAuthCard] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = HERO_SLIDES[currentImageIndex];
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
    const resolvedName = formatDisplayName(username, activeRole);

    const userObj = {
      id:
        activeRole === "owner"
          ? `owner-${Date.now()}`
          : activeRole === "admin"
          ? `admin-${Date.now()}`
          : `cust-${Date.now()}`,
      name: resolvedName,
      phone: isRegister ? phone.trim() : "",
      email: isRegister ? email.trim() : "",
      role: activeRole,
    };
    loginUser(userObj);
    goAfterLogin(activeRole);
  };

  const quickLogin = (roleKey) => {
    const resolvedName = formatDisplayName(username, roleKey);

    loginUser({
      id:
        roleKey === "owner"
          ? `owner-${Date.now()}`
          : roleKey === "admin"
          ? `admin-${Date.now()}`
          : `cust-${Date.now()}`,
      name: resolvedName,
      phone: "",
      email: "",
      role: roleKey,
    });
    goAfterLogin(roleKey);
  };

  return (
    <div className="relative w-full min-h-screen text-[#1c1b18] overflow-x-hidden flex flex-col">
      <section className="relative w-full flex-1 flex flex-col">
        <div className="relative w-full flex-1 overflow-hidden flex flex-col justify-between p-6 md:p-10">
          {/* Background Slideshow */}
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={index}
              src={slide.image}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Atmospheric Gradient for Crisp Typography Contrast */}
          <div
            className="absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,14,12,0.42) 0%, rgba(18,17,15,0.18) 38%, rgba(15,14,12,0.84) 100%)",
            }}
          />

          {/* Top Row: Pure Text Wordings Only (No Box / No Border) */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            {!selectedRole ? (
              <div className="flex flex-wrap items-center gap-6">
                {["customer", "owner", "admin"].map((roleKey) => {
                  const meta = ROLE_META[roleKey];
                  const Icon = meta.icon;
                  return (
                    <button
                      key={roleKey}
                      type="button"
                      onClick={() => handleChooseRole(roleKey)}
                      className="inline-flex items-center gap-2 text-white hover:text-[#f5f2eb] text-sm font-bold tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] hover:underline underline-offset-4 transition"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{meta.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="inline-flex items-center gap-4 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <ActiveIcon className="w-4 h-4" />
                  <span>{activeMeta.label}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(null);
                    setShowAuthCard(false);
                    setShowPassword(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 hover:text-white underline underline-offset-4 transition"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>Switch Role</span>
                </button>
              </div>
            )}

            {selectedRole && (
              <button
                type="button"
                onClick={() => quickLogin(selectedRole)}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#f5f2eb] text-sm font-extrabold drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] underline underline-offset-4 transition"
              >
                <span>Enter as {activeMeta.shortLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Bottom Row: Login / Register Card + Dynamic Slide Content */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pt-10">
            <div className="lg:col-span-5">
              {showAuthCard && (
                <div
                  className="w-full rounded-2xl p-5 md:p-6 shadow-2xl border border-white/60 space-y-4"
                  style={{ backgroundColor: "#f5f2eb", color: "#191815" }}
                >
                  <div>
                    <h2
                      className="text-lg font-extrabold"
                      style={{ color: "#191815" }}
                    >
                      {isRegister
                        ? `Register (${activeMeta.shortLabel})`
                        : `${activeMeta.shortLabel} Login`}
                    </h2>
                    <p
                      className="text-[11px]"
                      style={{ color: "#4a4740" }}
                    >
                      {activeMeta.hint}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Username"
                      style={INPUT_STYLE}
                      className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium outline-none focus:ring-2 focus:ring-[#191815]/30"
                    />

                    {isRegister && activeRole !== "admin" && (
                      <>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={activeMeta.emailPlaceholder}
                          style={INPUT_STYLE}
                          className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium outline-none focus:ring-2 focus:ring-[#191815]/30"
                        />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone Number"
                          style={INPUT_STYLE}
                          className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium outline-none focus:ring-2 focus:ring-[#191815]/30"
                        />
                      </>
                    )}

                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        style={INPUT_STYLE}
                        className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border text-xs font-medium outline-none focus:ring-2 focus:ring-[#191815]/30"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        style={{ color: "#191815" }}
                        className="absolute inset-y-0 right-0 px-3 flex items-center opacity-75 hover:opacity-100 transition"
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
                      style={{ backgroundColor: "#191815", color: "#f5f2eb" }}
                      className="w-full py-2.5 rounded-xl hover:opacity-95 font-bold text-xs transition cursor-pointer"
                    >
                      {isRegister
                        ? `Create ${activeMeta.shortLabel} Account`
                        : `Continue as ${activeMeta.shortLabel}`}
                    </button>
                  </form>

                  {activeRole !== "admin" && (
                    <div
                      className="text-[11px] flex items-center justify-between pt-1"
                      style={{ color: "#4a4740" }}
                    >
                      <span>{isRegister ? "Already registered?" : "New user?"}</span>
                      <button
                        type="button"
                        onClick={() => setIsRegister(!isRegister)}
                        style={{ color: "#191815" }}
                        className="font-bold underline cursor-pointer"
                      >
                        {isRegister ? "Login" : "Register"}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dynamic Content Changing With Each Image */}
            <div
              key={currentImageIndex}
              className={`${
                showAuthCard ? "lg:col-span-7" : "lg:col-span-12"
              } text-left lg:text-right space-y-3 transition-all duration-500`}
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f5f2eb] drop-shadow">
                {currentSlide.tag}
              </p>
              <h2
                className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-[-0.035em] leading-[0.98] drop-shadow-md"
                style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
              >
                {currentSlide.lines[0]}
                <br />
                {currentSlide.lines[1]}
                <br />
                {currentSlide.lines[2]}
                <br />
                {currentSlide.lines[3]}
              </h2>
              <p className="text-xs sm:text-sm text-white/90 font-medium max-w-md lg:ml-auto drop-shadow">
                {currentSlide.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
