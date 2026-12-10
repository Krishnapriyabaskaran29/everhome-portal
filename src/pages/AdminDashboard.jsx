import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Power,
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  User,
  FileText,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80";

function getNormalizedStatus(prop) {
  const raw = (prop?.status || "").toString().toUpperCase();
  if (raw === "VERIFIED" || raw === "APPROVED" || prop?.verified === true) {
    return "VERIFIED";
  }
  if (raw === "REJECTED") {
    return "REJECTED";
  }
  return "PENDING";
}

export default function AdminDashboard() {
  const app = useApp() || {};
  const {
    currentUser,
    properties = [],
    approveProperty,
    rejectProperty,
    isUploadEnabled = true,
    setIsUploadEnabled,
    toggleUploadEnabled,
  } = app;

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [uploadNotice, setUploadNotice] = useState("");
  const [actionNotice, setActionNotice] = useState("");
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectRemark, setRejectRemark] = useState(
    "Clear Patta copy or address proof required."
  );

  const safeProperties = Array.isArray(properties) ? properties : [];

  const counts = useMemo(() => {
    let pending = 0;
    let verified = 0;
    let rejected = 0;
    for (const p of safeProperties) {
      const s = getNormalizedStatus(p);
      if (s === "PENDING") pending += 1;
      else if (s === "VERIFIED") verified += 1;
      else if (s === "REJECTED") rejected += 1;
    }
    return {
      all: safeProperties.length,
      pending,
      verified,
      rejected,
    };
  }, [safeProperties]);

  const filteredProperties = useMemo(() => {
    if (statusFilter === "ALL") return safeProperties;
    return safeProperties.filter((p) => getNormalizedStatus(p) === statusFilter);
  }, [safeProperties, statusFilter]);

  const handleToggleUploads = () => {
    const nextState = !isUploadEnabled;
    if (typeof toggleUploadEnabled === "function") {
      toggleUploadEnabled();
    } else if (typeof setIsUploadEnabled === "function") {
      setIsUploadEnabled(nextState);
    }
    setUploadNotice(
      nextState
        ? "Owner Uploads turned ON — Land Owners can now submit new properties for verification."
        : "Owner Uploads turned OFF — New property uploads by Land Owners are currently paused."
    );
  };

  const handleApprove = (e, prop) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof approveProperty === "function") {
      approveProperty(prop.id, "Verified by Admin");
    }
    setActionNotice(
      `Approved "${prop.title}" — now live and visible to customers.`
    );
  };

  const handleConfirmReject = (e, prop) => {
    e.preventDefault();
    e.stopPropagation();
    const reason = rejectRemark.trim() || "Document needs re-upload";
    if (typeof rejectProperty === "function") {
      rejectProperty(prop.id, reason);
    }
    setRejectingId(null);
    setActionNotice(
      `Rejected "${prop.title}" — hidden from customers and owner notified.`
    );
  };

  if (currentUser && currentUser.role && currentUser.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#f4f1ea] text-[#191815] flex items-center justify-center px-6 pt-20">
        <div className="max-w-md w-full rounded-3xl bg-white border border-[#191815]/10 p-8 text-center space-y-4 shadow-sm">
          <h1 className="text-lg font-bold text-[#191815]">Admin Access Only</h1>
          <p className="text-xs text-[#524e46]">
            Sign in with an Admin account to verify Patta/registration documents and manage owner uploads.
          </p>
          <Link
            to="/auth"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Warm Stone Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f5f2eb]/80">
              EverHome • Admin Console
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#191815] mt-1">
              Admin Verification &amp; Portal Control
            </h1>
            <p className="text-xs sm:text-sm text-[#f5f2eb]/90 mt-1">
              Click any property card to inspect full owner-uploaded details before approving or rejecting.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleUploads}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold shadow-md transition cursor-pointer self-start lg:self-auto ${
              isUploadEnabled
                ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                : "bg-rose-600 hover:bg-rose-700 text-white"
            }`}
          >
            <Power className="w-4 h-4" />
            <span>
              {isUploadEnabled
                ? "Owner Uploads: ON (Allowed)"
                : "Owner Uploads: OFF (Paused)"}
            </span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 space-y-6">
        {/* Upload Toggle Notification Banner */}
        {uploadNotice && (
          <div
            className={`rounded-2xl px-4 py-3.5 text-xs font-semibold flex items-center justify-between gap-3 border shadow-xs ${
              isUploadEnabled
                ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                : "bg-amber-50 border-amber-200 text-amber-950"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isUploadEnabled ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : (
                <Bell className="w-4 h-4 text-amber-700 shrink-0" />
              )}
              <span>{uploadNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setUploadNotice("")}
              className="text-[11px] underline opacity-80 hover:opacity-100 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Property Action Notification Banner */}
        {actionNotice && (
          <div className="rounded-2xl px-4 py-3 text-xs font-semibold bg-white border border-[#191815]/15 text-[#191815] flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{actionNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setActionNotice("")}
              className="text-[11px] underline text-[#6e675d] hover:text-[#191815] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Status Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: "PENDING", label: `PENDING (${counts.pending})` },
            { key: "VERIFIED", label: `VERIFIED (${counts.verified})` },
            { key: "REJECTED", label: `REJECTED (${counts.rejected})` },
            { key: "ALL", label: `ALL (${counts.all})` },
          ].map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  active
                    ? "bg-[#191815] text-[#f5f2eb] shadow-xs"
                    : "bg-white hover:bg-[#ebe6dc] text-[#191815] border border-[#191815]/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Listings Cards Grid */}
        {filteredProperties.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#191815]/10 p-10 text-center space-y-2">
            <p className="text-base font-bold text-[#191815]">
              No {statusFilter === "ALL" ? "" : statusFilter.toLowerCase()} properties found
            </p>
            <p className="text-xs text-[#524e46]">
              Switch status tabs above or check back when Land Owners submit listings.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => {
              const normStatus = getNormalizedStatus(prop);
              const coverImg = prop.images?.[0] || prop.image || FALLBACK_IMG;
              const categoryText = `${prop.category || prop.type || "Property"}${
                prop.gender ? ` (${prop.gender})` : ""
              }`;

              return (
                <div
                  key={prop.id}
                  className="rounded-3xl bg-white border border-[#191815]/10 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    {/* Clickable Image & Details -> Opens /property/:id */}
                    <Link to={`/property/${prop.id}`} className="block group">
                      <div className="relative h-44 bg-[#e6e0d4] overflow-hidden">
                        <img
                          src={coverImg}
                          alt={prop.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>

                      <div className="p-5 pb-2 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#f4f1ea] text-[#191815]">
                            {categoryText}
                          </span>

                          {normStatus === "VERIFIED" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              approved
                            </span>
                          )}
                          {normStatus === "PENDING" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                              <Clock className="w-3.5 h-3.5" />
                              pending
                            </span>
                          )}
                          {normStatus === "REJECTED" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-rose-100 text-rose-800">
                              <XCircle className="w-3.5 h-3.5" />
                              rejected
                            </span>
                          )}
                        </div>

                        <h2 className="text-base font-bold text-[#191815] group-hover:underline leading-snug">
                          {prop.title}
                        </h2>

                        <div className="text-xs text-[#524e46] flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8c8478]" />
                          <span>
                            {prop.address || prop.location || prop.city || "Tamil Nadu"}
                          </span>
                        </div>

                        <div className="text-xs text-[#191815] font-medium flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#8c8478] shrink-0" />
                          <span>{prop.ownerName || "Property Owner"}</span>
                          {prop.ownerPhone && (
                            <>
                              <span className="text-[#8c8478]">•</span>
                              <Phone className="w-3 h-3 text-[#8c8478] shrink-0" />
                              <span>{prop.ownerPhone}</span>
                            </>
                          )}
                        </div>

                        <div className="text-xs text-[#524e46] flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-[#8c8478] shrink-0" />
                          <span className="truncate">
                            Document:{" "}
                            <strong className="text-[#191815]">
                              {prop.pattaFileName || prop.docType || "Verified Proof"}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </Link>

                    {/* Reject Reason Box */}
                    {rejectingId === prop.id && (
                      <div className="px-5 pt-2 space-y-2 border-t border-[#191815]/10">
                        <input
                          type="text"
                          value={rejectRemark}
                          onChange={(e) => setRejectRemark(e.target.value)}
                          placeholder="Reason for rejection..."
                          className="w-full px-3 py-2 rounded-xl bg-[#faf8f4] border border-rose-300 text-xs text-[#191815]"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={(e) => handleConfirmReject(e, prop)}
                            className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            Confirm Reject
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRejectingId(null);
                            }}
                            className="px-3 py-2 rounded-xl bg-[#f4f1ea] text-[#191815] text-xs font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="px-5 pb-5 pt-3 space-y-2">
                    {normStatus === "PENDING" && rejectingId !== prop.id && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={(e) => handleApprove(e, prop)}
                          className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setRejectingId(prop.id);
                            setRejectRemark("Clear Patta copy or address proof required.");
                          }}
                          className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    )}

                    {normStatus === "REJECTED" && rejectingId !== prop.id && (
                      <button
                        type="button"
                        onClick={(e) => handleApprove(e, prop)}
                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Approve Now</span>
                      </button>
                    )}

                    <Link
                      to={`/property/${prop.id}`}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold flex items-center justify-center gap-2 transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Verification Screen</span>
                    </Link>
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
