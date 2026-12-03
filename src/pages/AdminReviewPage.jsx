import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, CheckCircle2, XCircle, FileText, Phone, MapPin } from "lucide-react";
import { useApp } from "../context/AppContext";

const QUICK_REASONS = [
  "Your Patta is not registered in the government website.",
  "The submitted property address is improper or incomplete.",
  "Uploaded Patta or certificate document is blurry or unreadable.",
];

export default function AdminReviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, properties, reviewProperty } = useApp();

  const [rejectRemark, setRejectRemark] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-3">
        <p className="text-slate-700 font-semibold">Admin Verification Access Only.</p>
        <button
          onClick={() => navigate("/auth")}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
        >
          Login as Admin
        </button>
      </div>
    );
  }

  const prop = properties.find((p) => p.id === id);

  if (!prop) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-3">
        <p className="text-slate-700 font-semibold">Property submission not found.</p>
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
        >
          Back to Admin Queue
        </button>
      </div>
    );
  }

  const handleVerify = () => {
    reviewProperty(prop.id, "VERIFIED");
    navigate("/admin/dashboard");
  };

  const handleRejectSubmit = (e) => {
    e.preventDefault();
    if (!rejectRemark.trim()) return;
    reviewProperty(prop.id, "REJECTED", rejectRemark.trim());
    navigate("/admin/dashboard");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <button
        onClick={() => navigate("/admin/dashboard")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Verification Queue</span>
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
                {prop.category} {prop.gender ? `(${prop.gender})` : ""}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                {prop.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-2">{prop.title}</h1>
            <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
              <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>{prop.address}</span>
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Price / Monthly Rent</div>
            <div className="text-xl font-extrabold text-indigo-700">
              ₹{Number(prop.price).toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>
                {prop.docType || "Document"} ({prop.pattaFileName})
              </span>
            </div>
            <img
              src={prop.pattaPreviewUrl}
              alt="Patta or Certificate"
              className="w-full h-64 object-cover rounded-xl border border-slate-200"
            />
          </div>

          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Property Photo</span>
            </div>
            <img
              src={prop.images?.[0]}
              alt="Property"
              className="w-full h-64 object-cover rounded-xl border border-slate-200"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div>
            <span className="text-xs text-slate-500 block">Owner Name</span>
            <strong className="text-slate-900">{prop.ownerName}</strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Contact Number</span>
            <strong className="text-slate-900 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              {prop.ownerPhone}
            </strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Area & City</span>
            <strong className="text-slate-900">
              {prop.locality}, {prop.city}
            </strong>
          </div>
        </div>

        {!showRejectForm ? (
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleVerify}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify & Give Green Badge (Show to Customers)</span>
            </button>
            <button
              onClick={() => setShowRejectForm(true)}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition"
            >
              <XCircle className="w-4 h-4" />
              <span>Reject & Notify Owner to Recheck</span>
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleRejectSubmit}
            className="space-y-4 bg-rose-50 p-5 rounded-2xl border border-rose-200"
          >
            <div className="text-sm font-bold text-rose-900">
              Select or Type Rejection Reason (Sent to Owner):
            </div>

            <div className="flex flex-wrap gap-2">
              {QUICK_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setRejectRemark(reason)}
                  className="text-xs px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-rose-800 hover:bg-rose-100 text-left font-medium"
                >
                  {reason}
                </button>
              ))}
            </div>

            <textarea
              required
              rows={3}
              value={rejectRemark}
              onChange={(e) => setRejectRemark(e.target.value)}
              placeholder="Write why Patta, certificate, or address needs re-upload..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-rose-300 text-sm bg-white"
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold"
              >
                Send Notification to Owner
              </button>
              <button
                type="button"
                onClick={() => setShowRejectForm(false)}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}