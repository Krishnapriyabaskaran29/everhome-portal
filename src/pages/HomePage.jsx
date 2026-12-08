import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileCheck2,
  Search,
  PhoneCall,
  ArrowUpRight,
  Building2,
  Users,
  Home as HomeIcon,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const INTERIOR_PHOTO =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Owners Upload Property & Proof",
    desc: "Land owners and hostel operators submit real photos, exact Tamil Nadu address, and Patta or hostel registration certificates.",
    icon: FileCheck2,
  },
  {
    step: "02",
    title: "Admin Verifies Every Document",
    desc: "Our Admin Verification Officer checks ownership documents and address accuracy before approving any listing to go live.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Choose Your Stay Category",
    desc: "Customers browse only Admin-approved listings—separated cleanly into Girls/Boys Hostels, Family Rental Homes, and Bachelor Sharing Rooms.",
    icon: Search,
  },
  {
    step: "04",
    title: "Connect Directly & Move In",
    desc: "Inspect verified stay details, rent, facilities, and contact the verified owner directly without middlemen or fake promises.",
    icon: PhoneCall,
  },
];

const STAY_TYPES = [
  {
    title: "Hostels (Girls & Boys)",
    tag: "Student & Working Friendly",
    desc: "Separate verified Girls and Boys hostels with registration checks, food/room details, and safe locality verification.",
    link: "/properties?category=Hostels",
    icon: Users,
  },
  {
    title: "Rental Homes",
    tag: "Family & Independent Living",
    desc: "Patta-verified 1BHK, 2BHK, and independent houses across Chennai, Coimbatore, Madurai, and major TN towns.",
    link: "/properties?category=Rental+Home",
    icon: HomeIcon,
  },
  {
    title: "Bachelor Sharing Rooms",
    tag: "Flexible Shared Stays",
    desc: "Verified single and shared bachelor accommodations for men and women near IT parks, colleges, and transit hubs.",
    link: "/properties?category=Bachelor+Sharing+Rooms",
    icon: Building2,
  },
];

// --- ADD FAQS CONSTANT HERE ---
const FAQS = [
  {
    q: "Are all properties shown on this website genuine and verified?",
    a: "Yes. Every property listed on our portal is checked and approved by our Admin team before it becomes visible to you, so you only browse verified listings.",
  },
  {
    q: "How do I book or schedule a visit to see a property?",
    a: "Open any property's detail page, click 'Schedule a Site Visit' below the owner's contact number, select your preferred date, time slot, and visit type (In-Person or Video Call), and submit your request.",
  },
  {
    q: "Can I compare two or three properties before deciding?",
    a: "Yes. Simply tick the + Compare checkbox on up to 3 property cards on the Listings or Saved page, then click Compare Now in the bottom bar to view rent, gender tags, and amenities side-by-side.",
  },
  {
    q: "How do I save properties to check them later?",
    a: "Click the Heart icon on any property card to bookmark it, and view all your shortlisted properties anytime in the Savings / Saved page.",
  },
  {
    q: "How can I filter properties for Boys, Girls, or Family?",
    a: "Use the quick filter pills and search bar at the top of the Listings page to filter properties instantly by gender, occupancy type, or location.",
  },
  {
    q: "What if I have questions about rent or rules before visiting?",
    a: "Click 'Request Consultation' on the property detail page or contact the landowner directly using the details shown beside the property images.",
  },
];
// -----------------------------

export default function HomePage() {
  const { currentUser, properties } = useApp();

  const approvedListings = (properties || []).filter(
    (p) => p.status === "approved" || p.verified
  );

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815]">
      {/* SPLIT-SCREEN ARCHITECTURAL HERO (Matches Attached Navbar) */}
      <section className="w-full flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT PANEL (58%): Full-Bleed Architectural Interior Photo */}
        <div className="relative w-full lg:w-[58%] min-h-[380px] lg:min-h-[88vh] overflow-hidden">
          <img
            src={INTERIOR_PHOTO}
            alt="Modern verified living space"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,19,17,0.12) 0%, rgba(20,19,17,0.08) 65%, rgba(20,19,17,0.55) 100%)",
            }}
          />

          {/* Bottom-Left Emblem Pills */}
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10 flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-white text-[#1c1b18] font-bold text-xs flex items-center justify-center shadow-md">
              TN
            </span>
            <span className="w-9 h-9 rounded-full bg-[#1c1b18]/85 text-white font-medium text-xs flex items-center justify-center shadow-md">
              ✦
            </span>
            <span className="px-4 py-1.5 rounded-full border border-white/70 bg-black/20 backdrop-blur-sm text-white text-xs font-medium">
              2026
            </span>
          </div>
        </div>

        {/* RIGHT PANEL (42%): Warm Taupe Panel Explaining EverHome Clearly */}
        <div className="w-full lg:w-[42%] min-h-[520px] lg:min-h-[88vh] bg-[#8c8478] lg:rounded-br-[72px] px-7 sm:px-11 lg:px-12 pt-24 pb-10 md:pt-28 md:pb-12 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f3efe6]/85">
              Welcome{currentUser?.name ? `, ${currentUser.name}` : ""} • EverHome
            </p>

            <h1
              className="text-4xl sm:text-5xl xl:text-[52px] leading-[1.03] tracking-[-0.03em]"
              style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
            >
              <span className="font-bold text-[#191815]">Verified</span>
              <br />
              <span className="font-light text-[#f5f2eb]">stays &amp;</span>
              <br />
              <span className="font-light text-[#f5f2eb]">land</span>{" "}
              <span className="font-bold text-[#191815]">you</span>
              <br />
              <span className="font-bold text-[#191815]">can trust</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#f5f2eb]/95 leading-relaxed max-w-md pt-1">
              EverHome is an all-in-one verified accommodation portal for Tamil Nadu. Whether you
              need a <strong className="font-semibold text-[#191815]">Rental Home</strong>, a{" "}
              <strong className="font-semibold text-[#191815]">Girls or Boys Hostel</strong>, or a{" "}
              <strong className="font-semibold text-[#191815]">Bachelor Sharing Room</strong>, every
              listing is verified for Patta and registration documents before you see it.
            </p>
          </div>

          {/* Quick Trust Highlights + Action Links */}
          <div className="my-6 space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-[#f5f2eb]/95 p-3 text-center">
                <div className="text-sm font-bold text-[#191815]">100%</div>
                <div className="text-[10px] text-[#524e46] mt-0.5">Admin Checked</div>
              </div>
              <div className="rounded-2xl bg-[#f5f2eb]/95 p-3 text-center">
                <div className="text-sm font-bold text-[#191815]">3 Stays</div>
                <div className="text-[10px] text-[#524e46] mt-0.5">Hostel • Home • Room</div>
              </div>
              <div className="rounded-2xl bg-[#f5f2eb]/95 p-3 text-center">
                <div className="text-sm font-bold text-[#191815]">Zero</div>
                <div className="text-[10px] text-[#524e46] mt-0.5">Fake Brokers</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <Link
                to="/properties"
                className="flex-1 py-3 px-4 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition"
              >
                <span>Browse Verified Listings</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Bottom Editorial Note */}
          <div className="text-[11px] text-[#f5f2eb]/80 flex items-center justify-between border-t border-[#f5f2eb]/20 pt-3.5">
            <span>Patta &amp; Certificate Verified</span>
            <span>Tamil Nadu</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW EVERHOME WORKS (4-STEP STRUCTURED GUIDE) */}
      <section className="w-full px-6 md:px-12 py-14 md:py-16">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#191815]/10 pb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#6e675d]">
                Simple 4-Step Process
              </p>
              <h2
                className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#191815] mt-1"
                style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
              >
                How EverHome Works
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#524e46] max-w-md leading-relaxed">
              Designed so tenants, students, and families can find a safe stay without worrying
              about unverified owners or false listings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl bg-white border border-[#191815]/10 p-6 shadow-xs flex flex-col justify-between space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#8c8478]">
                      STEP {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-[#191815]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#191815] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#524e46] leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="pt-2 border-t border-[#191815]/5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Workflow</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: 3 STAY CATEGORIES EXPLAINED */}
      <section className="w-full px-6 md:px-12 pb-16">
        <div className="max-w-6xl mx-auto rounded-[36px] bg-[#8c8478] text-[#f5f2eb] p-7 sm:p-10 md:p-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f5f2eb]/80">
                All-In-One Accommodation
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191815] mt-1">
                What You Can Find on EverHome
              </h2>
            </div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition self-start md:self-auto"
            >
              <span>Explore All Stays</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STAY_TYPES.map((stay) => {
              const Icon = stay.icon;
              return (
                <div
                  key={stay.title}
                  className="rounded-3xl bg-[#f5f2eb] text-[#191815] p-6 flex flex-col justify-between space-y-5 shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#8c8478]/20 text-[#3b3832] text-[10px] font-semibold">
                        {stay.tag}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-[#191815] text-[#f5f2eb] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#191815]">{stay.title}</h3>
                    <p className="text-xs text-[#4a4740] leading-relaxed">{stay.desc}</p>
                  </div>

                  <Link
                    to={stay.link}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-medium transition"
                  >
                    <span>View {stay.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: RECENTLY VERIFIED PROPERTIES (IF AVAILABLE) */}
      {approvedListings.length > 0 && (
        <section className="w-full px-6 md:px-12 pb-16">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#6e675d]">
                  Live &amp; Verified
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#191815] mt-1">
                  Featured Approved Stays
                </h2>
              </div>
              <Link
                to="/properties"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191815] text-[#f5f2eb] text-xs font-medium hover:bg-black transition"
              >
                <span>View All ({approvedListings.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {approvedListings.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  to={`/property/${item.id}`}
                  className="group rounded-3xl bg-white border border-[#191815]/10 overflow-hidden shadow-xs hover:shadow-lg transition"
                >
                  <div className="relative h-48 bg-[#e6e0d4] overflow-hidden">
                    <img
                      src={item.image || INTERIOR_PHOTO}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#191815]/85 text-[#f5f2eb] text-[11px] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified</span>
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-[#6e675d] font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location || item.city || "Tamil Nadu"}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#191815] line-clamp-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-sm font-bold text-[#191815]">
                        ₹{Number(item.price || item.rent || 0).toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-medium text-[#6e675d]">
                        {item.category || item.type || "Stay"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

            {/* SECTION 5: FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="w-full px-6 md:px-12 pb-20">
        <div className="max-w-5xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center space-y-2 mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#6e675d]">
              Got Questions?
            </p>
            <h2
              className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#191815]"
              style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#524e46] max-w-xl mx-auto">
              Everything you need to know about finding verified stays, scheduling site visits,and connecting directly with landowners.
            </p>
          </div>

          {/* Accordion - 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {FAQS.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl bg-white border border-[#191815]/10 shadow-sm overflow-hidden transition h-fit"
              >
                <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none">
                  <h3 className="text-sm font-bold text-[#191815] pr-4 group-hover:text-[#8c8478] transition-colors">
                    {faq.q}
                  </h3>
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[#f4f1ea] flex items-center justify-center transition-transform duration-300 group-open:rotate-180">
                    <svg
                      className="w-4 h-4 text-[#191815]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-4 pb-4 pt-0 text-xs text-[#524e46] leading-relaxed border-t border-[#191815]/5 mt-2">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}