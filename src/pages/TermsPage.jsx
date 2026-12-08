import { Link } from "react-router-dom";
import { FileCheck2, ArrowLeft } from "lucide-react";

export default function TermsPage() {
  const sections = [
    {
      title: "1. Platform Role",
      body: "EverHome is a direct property discovery platform connecting customers with landowners for hostels, bachelor accommodations, rental homes, and properties for sale. We act as a listing and verification facilitator and are not a real estate broker.",
    },
    {
      title: "2. Admin Verification",
      body: "All properties submitted by landowners undergo an Admin document and detail review before going live. While we verify submitted ownership proofs, customers are advised to inspect the property in person and verify original documents before making any financial payment.",
    },
    {
      title: "3. Landowner Responsibilities",
      body: "Landowners must provide accurate rent, deposit, house rules, and genuine ownership documents. Any fake, duplicate, or misleading listings will be rejected or removed by the Admin.",
    },
    {
      title: "4. Site Visits & Direct Communication",
      body: "Site visits scheduled through EverHome are subject to landowner confirmation. Any rental agreement, advance deposit, or sale transaction is conducted directly between the customer and the landowner.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Stone Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 md:pt-28 md:pb-12 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/35 text-[11px] font-medium tracking-wide text-[#f5f2eb]">
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>Platform Guidelines</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#191815]"
            style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
          >
            Terms of Use
          </h1>
          <p className="text-xs sm:text-sm text-[#f5f2eb]/90 max-w-xl mx-auto leading-relaxed">
            The rules and responsibilities that keep EverHome safe and transparent.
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