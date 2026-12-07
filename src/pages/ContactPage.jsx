import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  HelpCircle,
  ArrowUpRight,
  Home,
  Search,
} from "lucide-react";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData({
      name: fullName.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submittedData) {
    return (
      <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] flex items-center justify-center px-6 py-24">
        <div className="max-w-lg w-full rounded-3xl bg-white border border-[#191815]/10 p-8 sm:p-10 text-center shadow-sm space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#6e675d]">
              Request Received
            </p>
            <h1
              className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#191815]"
              style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
            >
              Thank you! We will contact you soon.
            </h1>
            <p className="text-xs sm:text-sm text-[#524e46] leading-relaxed">
              Hi <strong className="text-[#191815]">{submittedData.name}</strong>, our EverHome
              team has noted your requirement and will reach out to{" "}
              <strong className="text-[#191815]">{submittedData.phone}</strong> shortly.
            </p>
          </div>

          <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-4 text-left space-y-1.5 text-xs">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6e675d]">
              Your Requirement Summary
            </div>
            <p className="text-[#191815] leading-relaxed">{submittedData.message}</p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f4f1ea] hover:bg-[#e8e2d5] text-[#191815] text-xs font-semibold transition"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Browse Listings</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815]">
      {/* Compact Warm Stone Editorial Header Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[32px] md:rounded-b-[44px]">
        <div className="max-w-6xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/35 text-[11px] font-medium tracking-wide text-[#f5f2eb]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>We&apos;re Here to Help</span>
          </div>

          <h1
            className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#191815]"
            style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
          >
            Contact EverHome
          </h1>

          <p className="text-xs sm:text-sm text-[#f5f2eb]/90 max-w-2xl mx-auto leading-relaxed">
            Tell us what kind of home, hostel, or bachelor stay you need and share your available
            phone number—our team will call you back.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full px-6 md:px-12 py-10 md:py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Top 3 Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-[#191815] shrink-0">
                <Phone className="w-4 h-4 text-[#8c8478]" />
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#6e675d]">
                  Phone
                </div>
                <div className="text-sm font-bold text-[#191815]">+91 98400 00000</div>
                <div className="text-xs text-[#524e46]">Mon–Sat, 9 AM – 7 PM IST</div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-[#191815] shrink-0">
                <Mail className="w-4 h-4 text-[#8c8478]" />
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#6e675d]">
                  Email
                </div>
                <div className="text-sm font-bold text-[#191815] break-all">
                  support@everhome.in
                </div>
                <div className="text-xs text-[#524e46]">We reply within 24 hours</div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#191815]/10 p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-[#191815] shrink-0">
                <MapPin className="w-4 h-4 text-[#8c8478]" />
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#6e675d]">
                  Office
                </div>
                <div className="text-sm font-bold text-[#191815]">Chennai, Tamil Nadu</div>
                <div className="text-xs text-[#524e46]">Serving all of Tamil Nadu</div>
              </div>
            </div>
          </div>

          {/* Bottom Grid: Tell Us Your Need + Quick Answers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Simplified Need Form (7 cols) */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-base font-bold text-[#191815]">
                  <Send className="w-4 h-4 text-[#8c8478]" />
                  <span>Tell Us Your Requirement</span>
                </div>
                <p className="text-xs text-[#524e46] mt-1">
                  Enter your name, an available phone number so we can contact you, and what stay
                  you&apos;re looking for.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your name"
                      style={{ color: "#191815", backgroundColor: "#faf8f4" }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#191815]/20 text-xs focus:outline-none focus:border-[#191815]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                      Available Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98401 23456 (so we can contact you)"
                      style={{ color: "#191815", backgroundColor: "#faf8f4" }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#191815]/20 text-xs focus:outline-none focus:border-[#191815]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Your Need / Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your need (e.g. 2 BHK rental house in Velachery, budget ₹15,000, moving next month)..."
                    style={{ color: "#191815", backgroundColor: "#faf8f4" }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#191815]/20 text-xs focus:outline-none focus:border-[#191815]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Request</span>
                </button>
              </form>
            </div>

            {/* Quick Answers (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-sm space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-base font-bold text-[#191815]">
                  <HelpCircle className="w-4 h-4 text-[#8c8478]" />
                  <span>Quick Answers</span>
                </div>

                <div className="space-y-3.5 text-xs leading-relaxed">
                  <div className="rounded-2xl bg-[#f4f1ea] p-4 space-y-1">
                    <div className="font-bold text-[#191815] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Listing not visible?</span>
                    </div>
                    <p className="text-[#4a4740] pl-5">
                      It may still be pending admin verification before going live.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#f4f1ea] p-4 space-y-1">
                    <div className="font-bold text-[#191815] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Want to list a property?</span>
                    </div>
                    <p className="text-[#4a4740] pl-5">
                      Register as a Land Owner and upload your Patta or hostel certificate.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#f4f1ea] p-4 space-y-1">
                    <div className="font-bold text-[#191815] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Document rejected?</span>
                    </div>
                    <p className="text-[#4a4740] pl-5">
                      Check the admin remark on your Owner Dashboard and re-upload a clear copy.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=support@everhome.in&su=Support%20Request%20-%20EverHome"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#8c8478] hover:bg-[#7a7266] text-[#f5f2eb] p-4 text-xs flex items-center justify-between transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span className="font-medium flex items-center gap-1.5">
                  EverHome Support Desk
                </span>
                <div className="flex items-center gap-1.5 font-bold text-[#191815]">
                  <span>Tamil Nadu</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
