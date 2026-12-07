import { useState } from "react";
import {Link} from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  HelpCircle,
  ArrowUpRight,
} from "lucide-react";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815]">
      {/* Warm Stone Editorial Header Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-12 md:pt-28 md:pb-16 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/35 text-[11px] font-medium tracking-wide text-[#f5f2eb]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>We&apos;re Here to Help</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#191815]"
            style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
          >
            Contact EverHome
          </h1>

          <p className="text-xs sm:text-sm text-[#f5f2eb]/90 max-w-2xl mx-auto leading-relaxed">
            Questions about a listing, a verification, or the portal? Reach out and our team will
            get back to you shortly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full px-6 md:px-12 py-10 md:py-14">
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

          {/* Bottom Grid: Send Us a Message + Quick Answers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Message Form (7 cols) */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#191815]/10 p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-base font-bold text-[#191815]">
                  <Send className="w-4 h-4 text-[#8c8478]" />
                  <span>Send Us a Message</span>
                </div>
                <p className="text-xs text-[#524e46] mt-1">
                  Fill in the details below and our support team will respond within 24 hours.
                </p>
              </div>

              {submitted && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Thank you! Your message has been sent to the EverHome support team.</span>
                </div>
              )}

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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Patta verification or hostel inquiry"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or feedback..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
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