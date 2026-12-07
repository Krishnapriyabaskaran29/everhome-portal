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
  CheckCircle2,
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
  } = app;
  const navigate = useNavigate();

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
