import { Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      body: "We collect basic details you provide when scheduling a site visit, saving properties, or posting a listing — such as your name, phone number, email address, and property ownership documents (Patta / Registration Proof).",
    },
    {
      title: "2. How We Use Your Information",
      body: "Your contact details are used solely to connect customers with verified landowners for site visits and property inquiries. Ownership documents uploaded by landowners are used strictly for internal Admin verification and are never displayed publicly.",
    },
    {
      title: "3. Data Sharing & Security",
      body: "We do not sell or rent your personal information to third-party marketers or brokers. Your contact number is only shared with the relevant landowner when you explicitly request a site visit or consultation.",
    },
    {
      title: "4. Local Storage & Preferences",
      body: "EverHome uses browser storage to remember your shortlisted properties, comparison list, and login session for a smoother browsing experience.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Stone Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 md:pt-28 md:pb-12 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/35 text-[11px] font-medium tracking-wide text-[#f5f2eb]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>Your Privacy Matters</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#191815]"
            style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
          >
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#f5f2eb]/90 max-w-xl mx-auto leading-relaxed">
            How EverHome collects, uses, and protects your information.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full px-6 md:px-12 py-10">
        <div className="max-w-3xl mx-auto space-y-5">
          {sections.map((s, i) => (
            <div
              key={i}
              className="rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-sm space-y-2"
            >
              <h2 className="text-sm font-bold text-[#191815]">{s.title}</h2>
              <p className="text-xs text-[#524e46] leading-relaxed">{s.body}</p>
            </div>
          ))}

          <div className="pt-4">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}