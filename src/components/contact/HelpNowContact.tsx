"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { helpNowServices } from "@/data/helpNowServices";
import { submitHelpNowContact } from "@/lib/api/helpNowContact";
import { HELP_NOW_OFFICES } from "@/components/contact/OfficesMap";

const CARD_SHADOW = "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px";
const FIELD =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] font-medium text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#f5a623] focus:ring-2 focus:ring-[#f5a623]/20";
const LABEL = "mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500";
const EMPTY = { name: "", email: "", phone: "", service: "", message: "" };

const CONTACTS = [
  { icon: Phone, label: "Call us", value: "+91 74288 08884", href: "tel:+917428808884" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 74288 08884", href: "https://wa.me/917428808884" },
  { icon: Mail, label: "Email", value: "hello@citycalls.in", href: "mailto:hello@citycalls.in" },
];

// Contact details + "Send a Message" (→ Admin → Enquiry Section → Contact Enquiry).
export function HelpNowContact() {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof EMPTY, value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError("Please enter a valid 10-digit mobile number.");
    setSending(true);
    try {
      await submitHelpNowContact({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        subject: `Help Now${form.service ? ` — ${form.service}` : ""}`,
        message: form.message.trim(),
        page: "helpnow.citycalls.in/contact",
      });
      setSent(true);
      setTimeout(() => {
        setForm(EMPTY);
        setSent(false);
      }, 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        {/* Contact details */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-white p-5" style={{ boxShadow: CARD_SHADOW }}>
            <h2 className="text-[16px] font-bold text-slate-900">Talk to us</h2>
            <p className="mt-1 text-[12.5px] text-slate-500">Questions about a booking, a service or working with us — we reply fast.</p>
            <ul className="mt-4 space-y-3">
              {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="group flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4dd] text-[#e08e0b] transition-colors group-hover:bg-[#f5a623] group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>
                      <span className="block text-[13.5px] font-semibold text-slate-900 group-hover:text-[#b5730f]">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4dd] text-[#e08e0b]">
                  <Clock className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Hours</span>
                  <span className="block text-[13.5px] font-semibold text-slate-900">Mon – Sat, 10:00 AM – 7:00 PM</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-5" style={{ boxShadow: CARD_SHADOW }}>
            <h2 className="text-[16px] font-bold text-slate-900">Our offices</h2>
            <ul className="mt-3 space-y-3">
              {HELP_NOW_OFFICES.map((office) => (
                <li key={office.city} className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e08e0b]" />
                  <span>
                    <span className="block text-[12.5px] font-bold text-slate-900">{office.city}</span>
                    <span className="block text-[12.5px] leading-relaxed text-slate-600">{office.lines.join(", ")}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Send a Message */}
        <div className="rounded-2xl bg-white p-5 md:p-7" style={{ boxShadow: CARD_SHADOW }}>
          <h2 className="text-[18px] font-bold text-slate-900">
            Send a <span className="text-[#f5a623]">Message</span>
          </h2>
          <p className="mt-1 text-[12.5px] text-slate-500">Fill in the form and our team will get back to you within 24 hours.</p>

          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="mt-5 flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
              >
                <CheckCircle2 className="h-14 w-14 text-emerald-500" />
                <h3 className="mt-4 text-[20px] font-bold text-slate-900">Message sent!</h3>
                <p className="mt-1.5 max-w-sm text-[13px] text-slate-600">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={(e) => void submit(e)} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className={LABEL}>Full name *</span>
                    <input required minLength={2} maxLength={80} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" className={FIELD} />
                  </label>
                  <label>
                    <span className={LABEL}>Phone number *</span>
                    <input required type="tel" inputMode="numeric" value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile" className={FIELD} />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className={LABEL}>Email *</span>
                    <input required type="email" maxLength={120} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" className={FIELD} />
                  </label>
                  <label>
                    <span className={LABEL}>Service</span>
                    <select value={form.service} onChange={(e) => update("service", e.target.value)} className={`${FIELD} cursor-pointer ${form.service ? "" : "text-slate-400"}`}>
                      <option value="">Select a service</option>
                      {helpNowServices.map((s) => (
                        <option key={s.slug} value={s.name} className="text-slate-900">{s.name}</option>
                      ))}
                      <option value="Other" className="text-slate-900">Other</option>
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className={LABEL}>Message *</span>
                  <textarea required minLength={2} maxLength={2000} rows={5} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="How can we help?" className={`${FIELD} resize-none`} />
                </label>
                {error && <p className="text-[12.5px] font-semibold text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5a623] py-3 text-[13.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#ffb93d] disabled:opacity-70"
                >
                  {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {sending ? "Sending…" : "Send Message"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
