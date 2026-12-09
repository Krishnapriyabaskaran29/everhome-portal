import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-10 md:pb-12">
      {/* Warm Stone Editorial Hero Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 py-12 md:py-16 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/35 text-[11px] font-medium tracking-wide text-[#f5f2eb]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>Admin Verified Patta &amp; Certificates Only</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#191815]"
            style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
          >
            About TN Stay &amp; Property
          </h1>

          <p className="text-xs sm:text-sm text-[#f5f2eb]/90 max-w-2xl mx-auto leading-relaxed">
            A trusted property portal connecting families, students, and working professionals with
            verified homes, hostels, and bachelor rooms across Tamil Nadu — every listing checked by
            our admin team before it goes live.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full px-6 md:px-12 py-10 md:py-14">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Our Story Card */}
          <div className="rounded-3xl bg-white border border-[#191815]/10 shadow-sm p-6 sm:p-8 md:p-10 space-y-4">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#191815]">
              <Sparkles className="w-4 h-4 text-[#8c8478]" />
              <span>Our Story</span>
            </div>

            <p className="text-xs sm:text-sm text-[#4a4740] leading-relaxed">
              Finding a safe home, hostel, or bachelor room in Tamil Nadu shouldn&apos;t feel like a
              gamble. Every day, tenants and students deal with fake listings, unverified owners,
              blurry Patta copies, and hostels with no registration certificate. We built{" "}
              <strong className="font-semibold text-[#191815]">TN Stay &amp; Property</strong> to fix
              exactly that.
            </p>

            <p className="text-xs sm:text-sm text-[#4a4740] leading-relaxed">
              Every property you see on this portal — whether it&apos;s a 2 BHK family house in
              Velachery, a boys&apos; hostel on OMR, a bachelor room in Anna Nagar, or an
              independent villa for sale in Coimbatore — has passed through an{" "}
              <strong className="font-semibold text-[#191815]">admin verification check</strong> for
              its Patta copy or registration certificate and a proper address, before it gets the
              green badge.
            </p>
          </div>

          {/* 3 Editorial Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 space-y-2 shadow-xs">
              <div className="w-9 h-9 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-[#191815]">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              </div>
              <h2 className="text-sm font-bold text-[#191815]">Patta &amp; Doc Check</h2>
              <p className="text-xs text-[#524e46] leading-relaxed">
                Owners submit Patta or registration certificates that are reviewed before publishing.
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 space-y-2 shadow-xs">
              <div className="w-9 h-9 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-[#191815]">
                <MapPin className="w-4 h-4 text-[#8c8478]" />
              </div>
              <h2 className="text-sm font-bold text-[#191815]">Tamil Nadu Focus</h2>
              <p className="text-xs text-[#524e46] leading-relaxed">
                Built for stays, hostels, bachelor rooms, and land across major TN hubs and towns.
              </p>
            </div>

            <div className="rounded-3xl bg-[#8c8478] text-[#f5f2eb] p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#f5f2eb]/80">
                  Ready to Browse
                </span>
                <h2 className="text-base font-bold text-[#191815]">
                  Find a verified stay today
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition"
                >
                  <span>View Listings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#f5f2eb]/90 hover:bg-white text-[#191815] text-xs font-medium transition"
                >
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}