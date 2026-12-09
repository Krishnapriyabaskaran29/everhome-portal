import { Link } from "react-router-dom";
import {
  Home,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    /*<footer className="w-full bg-[#8c8478] text-[#f5f2eb] rounded-t-[40px] md:rounded-t-[56px]">*/
    <footer className="w-full bg-[#8c8478] text-[#f5f2eb] rounded-t-[40px] md:rounded-t-[56px] -mt-10 md:mt-[10px] -mt-6 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          
          {/* Column 1: Brand + Tagline + Trust Badge */}
          <div className="space-y-3">
            <Link
              to="/home"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-[#191815] font-extrabold text-lg tracking-[-0.02em]"
            >
              <span className="w-8 h-8 rounded-full bg-[#191815] text-[#f5f2eb] flex items-center justify-center">
                <Home className="w-3.5 h-3.5" />
              </span>
              EverHome
            </Link>

            <p className="text-xs text-[#f5f2eb]/90 leading-relaxed max-w-xs">
              Admin-verified homes, hostels, and rental stays across Tamil Nadu —
              with <strong className="text-white">zero brokerage</strong> and no fake listings.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#191815]/30 border border-[#f5f2eb]/30 text-[10px] font-semibold text-[#f5f2eb]">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              <span>100% Admin-Verified Listings</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191815]">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-xs text-[#f5f2eb]/90">
              <li>
                <Link to="/home" onClick={scrollToTop} className="hover:text-white transition">Home</Link>
              </li>
              <li>
                <Link to="/properties" onClick={scrollToTop} className="hover:text-white transition">Browse Listings</Link>
              </li>
              <li>
                <Link to="/saved-properties" onClick={scrollToTop} className="hover:text-white transition">Saved Properties</Link>
              </li>
              <li>
                <Link to="/about" onClick={scrollToTop} className="hover:text-white transition">About Us</Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="hover:text-white transition">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Property Categories */}
          <div className="space-y-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191815]">
              Property Categories
            </h4>
            <ul className="space-y-1.5 text-xs text-[#f5f2eb]/90">
              <li>
                <Link to="/properties?category=Hostels" onClick={scrollToTop} className="hover:text-white transition">
                  Boys &amp; Girls Hostels
                </Link>
              </li>
              <li>
                <Link to="/properties?category=Bachelor+Sharing+Rooms" onClick={scrollToTop} className="hover:text-white transition">
                  Bachelor Sharing Rooms
                </Link>
              </li>
              <li>
                <Link to="/properties?category=Rental+Home" onClick={scrollToTop} className="hover:text-white transition">
                  Family Rental Homes
                </Link>
              </li>
              <li>
                <Link to="/properties?category=House+for+Sale" onClick={scrollToTop} className="hover:text-white transition">
                  Houses for Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: For Landowners + Contact */}
          <div className="space-y-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191815]">
              For Landowners
            </h4>

            <Link
              to="/owner/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
            >
              <span>List Your Property</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <div className="space-y-1.5 text-xs text-[#f5f2eb]/90 pt-1">
              <a
                href="https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=support@everhome.in&su=Support%20Request%20-%20EverHome"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#f5f2eb]/70" />
                support@everhome.in
              </a>
              <a
                href="tel:+919840000000"
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#f5f2eb]/70" />
                +91 98400 00000
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#f5f2eb]/70" />
                Chennai, Tamil Nadu
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#f5f2eb]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#f5f2eb]/80">
          <span>© 2026 EverHome. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy" onClick={scrollToTop} className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms" onClick={scrollToTop} className="hover:text-white transition">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}