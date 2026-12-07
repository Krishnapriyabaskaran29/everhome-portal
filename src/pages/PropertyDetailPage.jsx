import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  Phone,
  User,
  Building2,
  ArrowLeft,
  Users,
  CheckCircle2,
  Heart,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = useApp() || {};
  const { savedProperties = [], toggleSaveProperty } = app;
  const list = Array.isArray(app.properties) ? app.properties : [];
  const currentUser = app.currentUser || null;

  const property = list.find((p) => String(p?.id) === String(id));
  const isApproved = Boolean(
    property && (property.status === "approved" || property.verified === true)
  );
  const canView = isApproved || currentUser?.role === "admin";

  if (!property || !canView) {
    return (
      <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] flex items-center justify-center px-6 pt-20">
        <div className="max-w-md w-full rounded-3xl bg-white border border-[#191815]/10 p-8 text-center space-y-4 shadow-sm">
          <h1 className="text-lg font-bold text-[#191815]">
            Property not found or awaiting Admin verification.
          </h1>
          <p className="text-xs text-[#524e46] leading-relaxed">
            Only properties approved by Admin are visible on the customer site.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition"
          >
            <span>Back to Verified Listings</span>
          </Link>
        </div>
      </div>
    );
  }

  const categoryLabel = property.category || property.type || "Rental Home";
  const isMonthlyHome = categoryLabel.toLowerCase().includes("rental");

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Stone Header */}
      <div className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191815]/30 hover:bg-[#191815]/50 text-[#f5f2eb] text-xs font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            {isApproved ? (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815] text-emerald-400 text-xs font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Verified</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-900/40 text-amber-100 text-xs font-medium">
                <span>Pending Admin Approval</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Property Details */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Image + Description (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl overflow-hidden bg-white border border-[#191815]/10 shadow-sm h-72 sm:h-96">
              <img
                src={property.image || FALLBACK_IMAGE}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#191815] text-xs font-medium">
                  <Building2 className="w-3.5 h-3.5 text-[#8c8478]" />
                  <span>{categoryLabel}</span>
                </span>
                {property.gender && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8c8478]/20 text-[#191815] text-xs font-medium">
                    <Users className="w-3.5 h-3.5" />
                    <span>{property.gender}</span>
                  </span>
                )}
              </div>
              
              <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#191815]">
                {property.title}
              </h1>
               {/* Heart Icon */}
                <button
                  onClick={() => toggleSaveProperty(property.id)}
                  className="p-2.5 rounded-full bg-[#f4f1ea] hover:bg-[#e6e0d4] transition shrink-0 mt-1 shadow-sm"
                  aria-label="Save Property"
                >
                  <Heart
                    className={`w-6 h-6 transition-colors ${
                      savedProperties.includes(property.id)
                        ? "fill-rose-500 text-rose-500"
                        : "text-[#6e675d]"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#524e46] font-medium">
                <MapPin className="w-4 h-4 text-[#8c8478]" />
                <span>{property.location || property.city || "Tamil Nadu"}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#4a4740] leading-relaxed pt-2 border-t border-[#191815]/10">
                {property.description ||
                  "Verified property listed on EverHome with Patta / registration document verification."}
              </p>

              <div className="pt-2 flex flex-wrap gap-3 text-xs text-emerald-800 font-medium">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Patta / Certificate Checked</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Address Verified</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Rent & Owner Contact Card (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1 border-b border-[#191815]/10 pb-5">
              <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#6e675d]">
                Monthly Rent / Tariff
              </span>
              <div className="text-3xl font-bold text-[#191815]">
                ₹{Number(property.price || property.rent || 0).toLocaleString("en-IN")}
                <span className="text-xs font-normal text-[#6e675d] ml-1.5">
                  {isMonthlyHome ? "per month" : "per bed / month"}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
                Verified Owner Details
              </div>

              <div className="rounded-2xl bg-[#f4f1ea] p-4 flex items-center gap-3">
                <User className="w-4 h-4 text-[#8c8478]" />
                <div>
                  <div className="text-[11px] text-[#6e675d]">Owner Name</div>
                  <div className="font-bold text-[#191815]">
                    {property.ownerName || "Verified Owner"}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#f4f1ea] p-4 flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8c8478]" />
                <div>
                  <div className="text-[11px] text-[#6e675d]">Contact Number</div>
                  <div className="font-bold text-[#191815]">
                    {property.ownerPhone || "+91 98400 00000"}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="w-full py-3 px-4 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium flex items-center justify-center transition"
            >
              <span>Request Verification / Visit Support</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}