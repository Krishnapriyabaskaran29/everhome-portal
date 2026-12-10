import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  PlusCircle,
  Bell,
  ShieldCheck,
  Clock,
  XCircle,
  RefreshCw,
  MapPin,
  FileText,
  Lock,
  Calendar,
  Phone,
  User,
  CheckCircle2,
  Video,
  Edit3,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80";

export default function OwnerDashboard() {
  const app = useApp() || {};
  const {
    currentUser,
    isUploadEnabled = true,
    properties = [],
    notifications = [],
    markNotificationRead = () => {},
    siteVisits = [],
    acceptVisit = () => {},
    declineVisit = () => {},
    rescheduleVisit = () => {},
  } = app;
  const navigate = useNavigate();

  const [reschedulingId, setReschedulingId] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("Morning (10 AM - 12 PM)");

  if (!currentUser || currentUser.role !== "owner") {
    return (
      <div className="min-h-screen bg-[#f4f1ea] text-[#191815] flex items-center justify-center px-4 pt-20">
        <div className="max-w-lg w-full rounded-3xl bg-white border border-[#191815]/10 p-8 text-center space-y-4 shadow-sm">
          <p className="text-[#191815] font-bold">Land Owner Access Only.</p>
          <button
            type="button"
            onClick={() => navigate("/auth")}
            className="px-5 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
          >
            Login as Land Owner
          </button>
        </div>
      </div>
    );
  }

  const safeProperties = Array.isArray(properties) ? properties : [];
  const safeNotifications = Array.isArray(notifications) ? notifications : [];
  const currentOwnerName = (currentUser.name || "").trim().toLowerCase();

  const myProperties = safeProperties.filter((p) => {
    if (String(p.id || "").startsWith("sample-")) return false;
    if (p.ownerId && currentUser.id && p.ownerId === currentUser.id) return true;
    const propOwner = (p.ownerName || "").trim().toLowerCase();
    return Boolean(currentOwnerName && propOwner && propOwner === currentOwnerName);
  });

  const safeVisits = Array.isArray(siteVisits) ? siteVisits : [];
  const myVisits = safeVisits;

  const myPropertyIds = new Set(myProperties.map((p) => String(p.id)));

  const myNotifications = safeNotifications.filter((n) => {
    if (n.ownerId && currentUser.id && n.ownerId === currentUser.id) return true;
    const notifOwner = (n.ownerName || "").trim().toLowerCase();
    if (currentOwnerName && notifOwner && notifOwner === currentOwnerName) return true;
    return myPropertyIds.has(String(n.propertyId));
  });

  const isVerifiedStatus = (status) =>
    status === "VERIFIED" || status === "approved";
  const isRejectedStatus = (status) =>
    status === "REJECTED" || status === "rejected";

  return (
    <div className="min-h-screen w-full bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Stone Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[36px] md:rounded-b-[48px]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f5f2eb]/80">
              EverHome • Owner Console
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#191815] mt-1">
              Owner Dashboard ({currentUser.name})
            </h1>
            <p className="text-xs sm:text-sm text-[#f5f2eb]/90 mt-1">
              See how Admin reviews properties, track approval/rejection status, and re-upload if needed.
            </p>
          </div>

          {isUploadEnabled ? (
            <Link
              to="/owner/post-property"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold shadow-sm transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Upload New Property</span>
            </Link>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f5f2eb] text-[#191815] text-xs font-semibold">
              <Lock className="w-4 h-4" />
              <span>Uploads Paused by Admin</span>
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 space-y-8">
        {/* How Admin Approval & Rejection Works */}
        <section className="rounded-3xl bg-white border border-[#191815]/10 p-6 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#191815]">
              How Admin Approval &amp; Rejection Works
            </h2>
            <p className="text-xs text-[#524e46] mt-0.5">
              Once you upload a property with Patta or registration proof, Admin reviews your submission:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <Clock className="w-4 h-4 text-amber-700" />
                <span>1. Pending Admin Review</span>
              </div>
              <p className="text-xs text-[#4a4740] leading-relaxed">
                Your newly uploaded property starts as <strong>Pending</strong> while Admin checks
                your property details and uploaded document.
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>2. When Admin Approves</span>
              </div>
              <p className="text-xs text-[#4a4740] leading-relaxed">
                Status becomes <strong>Verified</strong> with a green badge and your stay goes live
                for customers to view and save.
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50/70 border border-rose-200/80 p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-900">
                <XCircle className="w-4 h-4 text-rose-700" />
                <span>3. When Admin Rejects</span>
              </div>
              <p className="text-xs text-[#4a4740] leading-relaxed">
                Admin sends a rejection notice with the reason. Open{" "}
                <strong>Recheck &amp; Re-Upload</strong> to fix details/proof and resubmit.
              </p>
            </div>
          </div>
        </section>

        {/* Admin Rejection Notifications */}
        {myNotifications.length > 0 && (
          <div className="bg-rose-50 border border-rose-200 rounded-3xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-rose-900 flex items-center gap-2">
              <Bell className="w-4 h-4 text-rose-600" />
              <span>Admin Notifications ({myNotifications.length})</span>
            </h2>
            <div className="space-y-2.5">
              {myNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className="bg-white border border-rose-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-[#191815]">
                      {notif.propertyTitle}
                    </div>
                    <p className="text-xs text-rose-700">{notif.message}</p>
                    <span className="text-[11px] text-[#6e675d]">{notif.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notif.isRead && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(notif.id)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-[#f4f1ea] text-[#191815] font-semibold"
                      >
                        Mark Read
                      </button>
                    )}
                    <Link
                      to={`/owner/post-property?edit=${notif.propertyId}`}
                      className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Recheck &amp; Re-Upload</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Visit Requests from Customers */}
        <div className="rounded-3xl bg-white border border-[#191815]/10 p-5 sm:p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#191815] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#8c8478]" />
              <span>Visit Requests ({myVisits.length})</span>
            </h2>
          </div>

          {myVisits.length === 0 ? (
            <p className="text-xs text-[#6e675d]">
              No site visit requests yet. When a customer schedules a visit, it will appear here.
            </p>
          ) : (
            <div className="space-y-3">
              {myVisits.map((visit) => {
                const status = visit.status || "Pending Owner Confirmation";
                const isConfirmed = status === "Confirmed";
                const isDeclined = status === "Declined";
                const isRescheduled = status === "Rescheduled";

                return (
                  <div
                    key={visit.id}
                    className="bg-[#faf8f4] border border-[#191815]/10 rounded-2xl p-4 space-y-3"
                  >
                    {/* Top Row: Property + Status Badge */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#191815]">
                          {visit.propertyTitle}
                        </div>
                        <div className="text-[11px] text-[#6e675d] mt-0.5 flex items-center gap-1.5">
                          {visit.visitType === "Video Call" ? (
                            <Video className="w-3 h-3" />
                          ) : (
                            <User className="w-3 h-3" />
                          )}
                          {visit.visitType}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          isConfirmed
                            ? "bg-emerald-100 text-emerald-800"
                            : isDeclined
                            ? "bg-rose-100 text-rose-800"
                            : isRescheduled
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-2 gap-2 text-xs bg-white p-3 rounded-xl border border-[#191815]/5">
                      <div>
                        <div className="text-[10px] text-[#6e675d] uppercase font-semibold">Date</div>
                        <div className="font-bold text-[#191815]">
                          {isRescheduled ? visit.suggestedDate : visit.date}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#6e675d] uppercase font-semibold">Time</div>
                        <div className="font-bold text-[#191815]">
                          {isRescheduled ? visit.suggestedTime : visit.timeSlot}
                        </div>
                      </div>
                    </div>

                    {/* Customer Info */}
                    <div className="space-y-1.5 text-xs text-[#191815]">
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-[#8c8478]" />
                        <span className="font-medium">{visit.visitorName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#8c8478]" />
                        <a
                          href={`tel:${visit.visitorPhone}`}
                          className="font-bold text-emerald-700 hover:underline"
                        >
                          {visit.visitorPhone}
                        </a>
                      </div>
                    </div>

                    {/* Reschedule Input */}
                    {reschedulingId === visit.id && (
                      <div className="bg-white border border-blue-200 rounded-xl p-3 space-y-2">
                        <div className="text-[11px] font-bold text-blue-900">
                          Suggest a new time:
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            value={newDate}
                            onChange={(e) => setNewDate(e.target.value)}
                            className="px-2 py-1.5 rounded-lg border border-[#191815]/20 text-xs"
                          />
                          <select
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                            className="px-2 py-1.5 rounded-lg border border-[#191815]/20 text-xs"
                          >
                            <option>Morning (10 AM - 12 PM)</option>
                            <option>Afternoon (2 PM - 4 PM)</option>
                            <option>Evening (5 PM - 7 PM)</option>
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              rescheduleVisit(visit.id, newDate, newTime);
                              setReschedulingId(null);
                              setNewDate("");
                            }}
                            className="flex-1 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold"
                          >
                            Send Reschedule
                          </button>
                          <button
                            type="button"
                            onClick={() => setReschedulingId(null)}
                            className="px-3 py-1.5 rounded-lg bg-[#f4f1ea] text-[11px] font-bold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    {!isConfirmed && !isDeclined && !isRescheduled && reschedulingId !== visit.id && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => acceptVisit(visit.id)}
                          className="flex-1 min-w-[80px] inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setReschedulingId(visit.id);
                            setNewDate(visit.date || "");
                            setNewTime(visit.timeSlot || "Morning (10 AM - 12 PM)");
                          }}
                          className="flex-1 min-w-[80px] inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold transition"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => declineVisit(visit.id)}
                          className="flex-1 min-w-[80px] inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const cleanPhone = String(visit.visitorPhone || "")
                              .replace(/\D/g, "")
                              .slice(-10);
                            const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
                            const baseUrl = isMobile
                              ? ["https://api", "whatsapp", "com/send"].join(".")
                              : ["https://web", "whatsapp", "com/send"].join(".");
                            window.open(baseUrl + "?phone=91" + cleanPhone, "_blank", "noopener,noreferrer");
                          }}
                          className="inline-flex items-center justify-center px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white transition cursor-pointer"
                          title={`Chat on WhatsApp with ${visit.visitorName}`}
                        >
                          <svg
                            viewBox="0 0 32 32"
                            fill="currentColor"
                            className="w-4 h-4"
                            aria-hidden="true"
                          >
                            <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.56-1.72a12.74 12.74 0 0 0 6.344 1.688h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.38h-.004a10.58 10.58 0 0 1-5.394-1.478l-.386-.23-3.892 1.02 1.04-3.794-.252-.4a10.556 10.556 0 0 1-1.622-5.638c0-5.834 4.748-10.582 10.586-10.582 2.826 0 5.482 1.102 7.48 3.1a10.514 10.514 0 0 1 3.096 7.486c0 5.836-4.748 10.584-10.582 10.584zm5.806-7.926c-.318-.16-1.882-.928-2.174-1.034-.292-.106-.504-.16-.716.16-.212.318-.822 1.034-1.008 1.246-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.158-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.158.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.882-.77 2.148-1.512.266-.742.266-1.378.186-1.512-.08-.132-.292-.212-.61-.372z" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Owner's Uploaded Properties */}
        {myProperties.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#191815]/10 p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#191815]">No properties uploaded yet</p>
            <p className="text-xs text-[#524e46]">
              Click &ldquo;Upload New Property&rdquo; above to submit a stay with Patta or
              registration proof for Admin review.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProperties.map((prop) => {
              const verified = isVerifiedStatus(prop.status) || prop.verified === true;
              const rejected = isRejectedStatus(prop.status);
              const coverImg = prop.images?.[0] || prop.image || FALLBACK_IMG;

              return (
                <div
                  key={prop.id}
                  className="bg-white rounded-3xl border border-[#191815]/10 overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={coverImg}
                      alt={prop.title}
                      className="w-full h-44 object-cover bg-[#e6e0d4]"
                    />
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f4f1ea] text-[#191815]">
                          {prop.category || prop.type}{" "}
                          {prop.gender ? `• ${prop.gender}` : ""}
                        </span>

                        {verified && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            VERIFIED
                          </span>
                        )}
                        {!verified && !rejected && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                            <Clock className="w-3.5 h-3.5" />
                            PENDING
                          </span>
                        )}
                        {rejected && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                            <XCircle className="w-3.5 h-3.5" />
                            REJECTED
                          </span>
                        )}
                      </div>

                      <h3 className="font-bold text-[#191815] text-base">{prop.title}</h3>
                      <p className="text-xs text-[#524e46] flex items-start gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8c8478]" />
                        <span>{prop.address || prop.location || "Tamil Nadu"}</span>
                      </p>
                      {(prop.docType || prop.pattaFileName) && (
                        <div className="text-xs text-[#191815] font-medium flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-[#8c8478]" />
                          <span>
                            {prop.docType || "Document"}:{" "}
                            {prop.pattaFileName || "Uploaded"}
                          </span>
                        </div>
                      )}

                      {rejected && prop.adminRemark && (
                        <p className="text-xs bg-rose-50 text-rose-800 p-2.5 rounded-xl border border-rose-200">
                          <strong>Reason:</strong> {prop.adminRemark}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    {rejected ? (
                      <Link
                        to={`/owner/post-property?edit=${prop.id}`}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Recheck &amp; Re-Upload</span>
                      </Link>
                    ) : (
                      <div className="text-[11px] text-center text-[#524e46] py-2 bg-[#f4f1ea] rounded-xl font-medium">
                        {verified
                          ? "Live & visible to customers with Green Badge"
                          : "Waiting for Admin verification"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
