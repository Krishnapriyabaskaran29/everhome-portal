import { useState } from "react";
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
  Calendar,
  Clock,
  Video,
  UserCheck,
  X,
  Share2,
  FileText,
  Sparkles,
  XCircle,
  Image as ImageIcon,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85";

async function shareProperty(property) {
  const propertyUrl = `${window.location.origin}/property/${property.id}`;
  const priceText = `₹${Number(property.price || property.rent || 0).toLocaleString("en-IN")}`;
  const catText =
    (property.category || "Stay") + (property.gender ? ` (${property.gender})` : "");

  const shareText = `🏠 ${property.title}\n📍 ${property.location || property.city || "Tamil Nadu"}\n💰 ${priceText} / month\n🛏️ ${catText}\n\n${property.description || "Verified property on EverHome."}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: property.title,
        text: shareText,
        url: propertyUrl,
      });
    } catch {
      // user cancelled
    }
  } else {
    try {
      await navigator.clipboard.writeText(`${shareText}\n\n👉 ${propertyUrl}`);
      alert("Property details copied to clipboard! Paste it anywhere to share.");
    } catch {
      alert("Unable to share. Copy the URL manually: " + propertyUrl);
    }
  }
}

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = useApp() || {};
  const {
    savedProperties = [],
    toggleSaveProperty = () => {},
    scheduleVisit = () => {},
    approveProperty,
    rejectProperty,
  } = app;
  const list = Array.isArray(app.properties) ? app.properties : [];
  const currentUser = app.currentUser || null;
  const isAdmin = currentUser?.role === "admin";

  const property = list.find((p) => String(p?.id) === String(id));
  const isApproved = Boolean(
    property &&
      (property.status === "approved" ||
        property.status === "VERIFIED" ||
        property.verified === true)
  );
  const canView = isApproved || isAdmin;

  const [showVisitModal, setShowVisitModal] = useState(false);
  const [visitType, setVisitType] = useState("In-Person");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("Morning (10 AM - 12 PM)");
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const next7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      dateStr: d.toISOString().split("T")[0],
      dayName: d.toLocaleDateString("en-IN", { weekday: "short" }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString("en-IN", { month: "short" }),
    };
  });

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

  const rawPhotos = [
    ...(Array.isArray(property.images) ? property.images : []),
    property.image,
    property.photo,
  ].filter(Boolean);
  const galleryPhotos = Array.from(new Set(rawPhotos));
  const mainPhoto = galleryPhotos[activePhotoIndex] || galleryPhotos[0] || FALLBACK_IMAGE;

  const categoryLabel = property.category || property.type || "Rental Home";
  const isMonthlyHome = categoryLabel.toLowerCase().includes("rental");
  const isHostel = property.category === "Hostels";
  const isBachelor = property.category === "Bachelor Sharing Rooms";
  const isHomeOrSale =
    property.category === "Rental Home" || property.category === "House for Sale";

  const hostelFacilities = isHostel
    ? [
        property.hasWifi ? "Wi-Fi Available" : null,
        property.hasWater247 ? "24/7 Water Facility" : null,
        property.hasHeater ? "Water Heater / Geyser" : null,
        ...(Array.isArray(property.amenities) ? property.amenities : []),
      ].filter((v, idx, arr) => v && arr.indexOf(v) === idx)
    : [];

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorPhone.trim()) return;
    scheduleVisit({
      propertyId: property.id,
      propertyTitle: property.title,
      visitType,
      date: selectedDate || next7Days[0].dateStr,
      timeSlot: selectedSlot,
      visitorName: visitorName.trim(),
      visitorPhone: visitorPhone.trim(),
    });
    setIsSubmitted(true);
  };

  const handleAdminApprove = () => {
    if (typeof approveProperty === "function") {
      approveProperty(property.id, "Verified by Admin");
    }
    navigate("/admin/dashboard");
  };

  const handleAdminRejectConfirm = () => {
    const reasonText =
      rejectReason.trim() || "Incomplete or unclear property/document details.";
    if (typeof rejectProperty === "function") {
      rejectProperty(property.id, reasonText);
    }
    setShowRejectBox(false);
    navigate("/admin/dashboard");
  };

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Stone Header */}
      <div className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(isAdmin ? "/admin/dashboard" : -1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191815]/30 hover:bg-[#191815]/50 text-[#f5f2eb] text-xs font-medium transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isAdmin ? "Back to Verification Queue" : "Back"}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {isApproved ? (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815] text-emerald-400 text-xs font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Verified</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-900/50 text-amber-100 text-xs font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>Pending Admin Approval</span>
              </span>
            )}

            {isAdmin && (
              <>
                <button
                  type="button"
                  onClick={handleAdminApprove}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowRejectBox((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Reject</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-8 space-y-6">
        {/* Admin Verification Control Panel */}
        {isAdmin && (
          <div className="rounded-3xl bg-white border border-[#191815]/15 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#8c8478]">
                  Admin Verification Checklist
                </span>
                <h2 className="text-base sm:text-lg font-bold text-[#191815]">
                  Inspect Owner Submission — {property.title}
                </h2>
                <p className="text-xs text-[#524e46]">
                  Verify property photos, room/stay specs, owner contact, address, and Patta/certificate proof before approving or rejecting.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleAdminApprove}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve Listing</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowRejectBox((prev) => !prev)}
                  className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject Listing</span>
                </button>
              </div>
            </div>

            {showRejectBox && (
              <div className="pt-4 border-t border-[#191815]/10 space-y-2.5">
                <label className="text-xs font-bold text-[#191815] block">
                  Rejection Reason (sent to Land Owner for re-upload)
                </label>
                <input
                  type="text"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="e.g. Patta / registration proof image is blurry or address mismatch"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAdminRejectConfirm}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition cursor-pointer"
                  >
                    Confirm Rejection
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRejectBox(false)}
                    className="px-3.5 py-2 rounded-xl bg-[#f4f1ea] text-[#191815] text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Photos + Specs + Description (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-[#191815]/10 p-4 shadow-sm space-y-3">
              <div className="relative rounded-2xl overflow-hidden bg-[#e6e0d4] h-72 sm:h-96">
                <img
                  src={mainPhoto}
                  alt={property.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover"
                />

                {!isAdmin && (
                  <button
                    type="button"
                    onClick={() => shareProperty(property)}
                    className="absolute bottom-4 right-4 z-10 p-3 rounded-full bg-white/95 hover:bg-white shadow-lg transition hover:scale-110 cursor-pointer"
                    aria-label="Share Property"
                    title="Share Property"
                  >
                    <Share2 className="w-5 h-5 text-[#191815]" />
                  </button>
                )}
              </div>

              {/* Thumbnail strip for multiple uploaded photos */}
              {galleryPhotos.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {galleryPhotos.map((imgSrc, idx) => (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                        activePhotoIndex === idx
                          ? "border-[#191815]"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${property.title} view ${idx + 1}`}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {galleryPhotos.length === 0 && (
                <div className="text-[11px] text-[#6e675d] flex items-center gap-1.5 px-1">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Showing default preview image (no custom photo file stored).</span>
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-xs space-y-5">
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

                {!isAdmin && (
                  <button
                    type="button"
                    onClick={() => toggleSaveProperty(property.id)}
                    className="p-2.5 rounded-full bg-[#f4f1ea] hover:bg-[#e6e0d4] transition shrink-0 mt-1 shadow-sm cursor-pointer"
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
                )}
              </div>

              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#524e46] font-medium">
                <MapPin className="w-4 h-4 text-[#8c8478] shrink-0" />
                <span>{property.location || property.city || "Tamil Nadu"}</span>
              </div>

              {/* Category-Specific Submitted Details */}
              {isHomeOrSale && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-[#191815]/10">
                  {property.bhkType && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Rooms / BHK Type</span>
                      <strong className="text-sm text-[#191815]">
                        {property.bhkType}
                      </strong>
                    </div>
                  )}
                  {property.floorNumber && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Exact Floor</span>
                      <strong className="text-sm text-[#191815]">
                        {property.floorNumber}
                      </strong>
                    </div>
                  )}
                  {property.furnishing && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Furnishing Status</span>
                      <strong className="text-sm text-[#191815]">
                        {property.furnishing}
                      </strong>
                    </div>
                  )}
                  {property.parking && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Parking Availability</span>
                      <strong className="text-sm text-[#191815]">
                        {property.parking}
                      </strong>
                    </div>
                  )}
                  {(property.furnishingDetails ||
                    (Array.isArray(property.furnishingItems) &&
                      property.furnishingItems.length > 0)) && (
                    <div className="sm:col-span-2 rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">
                        Furnishing Items Included
                      </span>
                      <strong className="text-xs sm:text-sm text-[#191815]">
                        {property.furnishingDetails ||
                          property.furnishingItems.join(", ")}
                      </strong>
                    </div>
                  )}
                </div>
              )}

              {isHostel && (
                <div className="space-y-3 text-xs pt-2 border-t border-[#191815]/10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(property.sharingType || property.bhkType) && (
                      <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                        <span className="text-[#6e675d] block">Room Sharing Type</span>
                        <strong className="text-sm text-[#191815]">
                          {property.sharingType || property.bhkType}
                        </strong>
                      </div>
                    )}
                    {property.foodIncluded && (
                      <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                        <span className="text-[#6e675d] block">Food / Mess Facility</span>
                        <strong className="text-sm text-[#191815]">
                          {property.foodIncluded}
                        </strong>
                      </div>
                    )}
                    {(property.safetyFeatures || property.curfewTiming) && (
                      <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                        <span className="text-[#6e675d] block">
                          {property.gender === "Girls"
                            ? "Safety & Security"
                            : "Gate / Curfew Timings"}
                        </span>
                        <strong className="text-sm text-[#191815]">
                          {property.gender === "Girls"
                            ? property.safetyFeatures || property.curfewTiming
                            : property.curfewTiming || property.safetyFeatures}
                        </strong>
                      </div>
                    )}
                    {property.parking && (
                      <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                        <span className="text-[#6e675d] block">Parking Availability</span>
                        <strong className="text-sm text-[#191815]">
                          {property.parking}
                        </strong>
                      </div>
                    )}
                  </div>

                  {hostelFacilities.length > 0 && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10 space-y-2">
                      <span className="text-[#6e675d] block">
                        Hostel Facilities Available
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {hostelFacilities.map((fac) => (
                          <span
                            key={fac}
                            className="px-3 py-1 rounded-full bg-white border border-[#191815]/15 text-xs font-semibold text-[#191815]"
                          >
                            {fac}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {isBachelor && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-[#191815]/10">
                  {property.totalCapacity && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Total Room Capacity</span>
                      <strong className="text-sm text-[#191815]">
                        {property.totalCapacity} Members
                      </strong>
                    </div>
                  )}
                  {(property.occupiedMembers !== undefined ||
                    property.vacantSpots !== undefined) && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">
                        Occupancy &amp; Vacancy
                      </span>
                      <strong className="text-sm text-emerald-800">
                        {property.occupiedMembers ?? 0} Occupied •{" "}
                        {property.vacantSpots ?? 0} Vacant
                      </strong>
                    </div>
                  )}
                  {property.furnishing && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Furnishing Status</span>
                      <strong className="text-sm text-[#191815]">
                        {property.furnishing}
                      </strong>
                    </div>
                  )}
                  {property.parking && (
                    <div className="rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">Parking Availability</span>
                      <strong className="text-sm text-[#191815]">
                        {property.parking}
                      </strong>
                    </div>
                  )}
                  {(property.furnishingDetails ||
                    (Array.isArray(property.furnishingItems) &&
                      property.furnishingItems.length > 0)) && (
                    <div className="sm:col-span-2 rounded-2xl bg-[#faf8f4] p-3.5 border border-[#191815]/10">
                      <span className="text-[#6e675d] block">
                        Furnishing Items Included
                      </span>
                      <strong className="text-xs sm:text-sm text-[#191815]">
                        {property.furnishingDetails ||
                          property.furnishingItems.join(", ")}
                      </strong>
                    </div>
                  )}
                </div>
              )}

              {property.nearbyLandmarks && (
                <div className="rounded-2xl bg-[#f4f1ea] p-4 text-xs space-y-1">
                  <div className="font-bold text-[#191815] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#8c8478]" />
                    <span>Nearby Main Landmarks</span>
                  </div>
                  <p className="text-[#4a4740]">{property.nearbyLandmarks}</p>
                </div>
              )}

              <p className="text-xs sm:text-sm text-[#4a4740] leading-relaxed pt-2 border-t border-[#191815]/10">
                {property.description ||
                  "Verified property listed on EverHome with Patta / registration document verification."}
              </p>

              <div className="pt-2 flex flex-wrap gap-3 text-xs text-emerald-800 font-medium">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Patta / Certificate Proof Attached</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Owner &amp; Address Submitted</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Rent, Owner Details, Proof & Actions (5 cols) */}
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
                Submitted Owner &amp; Document Details
              </div>

              <div className="rounded-2xl bg-[#f4f1ea] p-4 flex items-center gap-3">
                <User className="w-4 h-4 text-[#8c8478] shrink-0" />
                <div>
                  <div className="text-[11px] text-[#6e675d]">Owner Name</div>
                  <div className="font-bold text-[#191815]">
                    {property.ownerName || "Property Owner"}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#f4f1ea] p-4 flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8c8478] shrink-0" />
                <div>
                  <div className="text-[11px] text-[#6e675d]">Contact Number</div>
                  <div className="font-bold text-[#191815]">
                    {property.ownerPhone || "Not provided"}
                  </div>
                </div>
              </div>

              {property.address && (
                <div className="rounded-2xl bg-[#f4f1ea] p-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8c8478] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-[#6e675d]">Full Address</div>
                    <div className="font-bold text-[#191815] leading-relaxed">
                      {property.address}
                    </div>
                  </div>
                </div>
              )}

              {(property.docType || property.pattaFileName) && (
                <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4 flex items-start gap-3">
                  <FileText className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-amber-900">
                      {property.docType || "Verification Document"}
                    </div>
                    <div className="font-bold text-[#191815] break-all mt-0.5">
                      {property.pattaFileName || "Uploaded"}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {property.visitingHours && (
              <div className="rounded-2xl bg-[#f4f1ea] p-4 flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#8c8478] shrink-0" />
                <div>
                  <div className="text-[11px] text-[#6e675d]">Visiting Hours</div>
                  <div className="font-bold text-[#191815] text-xs">
                    {property.visitingHours}
                  </div>
                </div>
              </div>
            )}

            {/* Customer-only Visit & Support Buttons */}
            {!isAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setShowVisitModal(true);
                    setIsSubmitted(false);
                    setSelectedDate(next7Days[0].dateStr);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#8c8478] hover:bg-[#7a7266] text-[#f5f2eb] text-xs font-bold flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule a Site Visit</span>
                </button>

                <Link
                  to="/contact"
                  className="w-full py-3 px-4 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium flex items-center justify-center transition"
                >
                  <span>Request Verification / Visit Support</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Schedule Visit Modal (Customers only) */}
      {!isAdmin && showVisitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-[#191815]/10 bg-[#f4f1ea] sticky top-0 z-10">
              <div>
                <h2 className="text-lg font-bold text-[#191815]">
                  Schedule a Site Visit
                </h2>
                <p className="text-xs text-[#6e675d]">{property.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowVisitModal(false)}
                className="p-2 rounded-full hover:bg-[#191815]/10 transition cursor-pointer"
              >
                <X className="w-5 h-5 text-[#191815]" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {isSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
                    <UserCheck className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-bold text-[#191815]">
                    Visit Requested!
                  </h3>
                  <p className="text-xs text-[#6e675d] max-w-xs mx-auto">
                    Your visit request has been sent to the owner. They will
                    confirm your slot shortly via phone or WhatsApp.
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    Status: Pending Owner Confirmation
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowVisitModal(false)}
                    className="block mx-auto mt-4 px-6 py-2.5 rounded-xl bg-[#191815] text-[#f5f2eb] text-xs font-bold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVisitSubmit} className="space-y-5">
                  <div className="flex bg-[#f4f1ea] p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setVisitType("In-Person")}
                      className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        visitType === "In-Person"
                          ? "bg-white shadow-sm text-[#191815]"
                          : "text-[#6e675d]"
                      }`}
                    >
                      <UserCheck className="w-3.5 h-3.5" /> In-Person
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitType("Video Call")}
                      className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        visitType === "Video Call"
                          ? "bg-white shadow-sm text-[#191815]"
                          : "text-[#6e675d]"
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" /> Video Call
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#191815] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#8c8478]" /> Select Date
                    </label>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {next7Days.map((d) => (
                        <button
                          key={d.dateStr}
                          type="button"
                          onClick={() => setSelectedDate(d.dateStr)}
                          className={`flex flex-col items-center justify-center min-w-[60px] py-2 rounded-xl border text-xs transition shrink-0 cursor-pointer ${
                            selectedDate === d.dateStr
                              ? "bg-[#191815] border-[#191815] text-white"
                              : "bg-white border-[#191815]/20 text-[#191815] hover:border-[#191815]"
                          }`}
                        >
                          <span className="text-[10px] opacity-80">{d.dayName}</span>
                          <span className="text-base font-bold leading-none my-1">
                            {d.dayNum}
                          </span>
                          <span className="text-[10px] opacity-80">{d.month}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#191815] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#8c8478]" /> Select Time Slot
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Morning (10 AM - 12 PM)",
                        "Afternoon (2 PM - 4 PM)",
                        "Evening (5 PM - 7 PM)",
                      ].map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                            selectedSlot === slot
                              ? "bg-[#191815] text-white"
                              : "bg-[#f4f1ea] text-[#191815] hover:bg-[#e8e2d5]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[#191815] mb-1 block">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="e.g. Priya"
                        className="w-full px-3 py-2 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#191815] mb-1 block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={visitorPhone}
                        onChange={(e) => setVisitorPhone(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="w-full px-3 py-2 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-bold transition cursor-pointer"
                  >
                    Confirm Visit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
