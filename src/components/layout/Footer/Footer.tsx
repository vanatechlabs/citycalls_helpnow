"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, type Variants } from "framer-motion";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
  Linkedin,
  ChevronRight,
} from "lucide-react";
import { helpNowServices } from "@/data/helpNowServices";
import type { HelpNowFooter } from "@/lib/api/helpNowHome";
const callIcon = "/assets/icons/call.png";
const mapIcon = "/assets/icons/maps.png";
const playIcon = "/assets/icons/play.png";
const appleIcon = "/assets/icons/apple.png";

// Reusable animation variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, x: -16, y: 16 },
  show: { opacity: 1, x: 0, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

const iconPop: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -180 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 200, damping: 15 },
  },
};

// The footer as it was before it came from the admin — shown when the API
// can't be reached (and matching the backend's defaults).
const FOOTER_DEFAULTS: HelpNowFooter = {
  brandName: "HelpNow",
  brandBadge: "HelpNow",
  description: "Trusted home and maid services in Ghaziabad — verified helpers, transparent hourly pricing, doorstep convenience.",
  socials: { facebook: "#", instagram: "#", twitter: "#", youtube: "#", linkedin: "#" },
  helpTitle: "Need Help? Call Us",
  phone: "+91 74288 08884",
  hours: "Mon - Sun: 8:00 AM - 8:00 PM",
  quickLinksHeading: "Quick Links",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Happy Reviews", href: "#reviews" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Refund & Cancellation", href: "#" },
  ],
  servicesHeading: "Popular Services",
  // Every Help Now service page.
  services: helpNowServices.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  contactHeading: "Get In Touch",
  email: "hello@citycalls.in",
  addresses: [
    { address: "First Floor, A 24, A Block, Sector 63, Noida, Uttar Pradesh 201301" },
    { address: "Sector 10, Raj Nagar, Ghaziabad, Uttar Pradesh 201002" },
  ],
  showApps: true,
  appsHeading: "Download Our App",
  playStoreUrl: "#",
  appStoreUrl: "#",
  wordmark: "helpnow",
  copyright: "A Part of CityCalls. All rights reserved.",
  bottomLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

const SOCIAL_ICONS = { facebook: Facebook, instagram: Instagram, twitter: Twitter, youtube: Youtube, linkedin: Linkedin } as const;

// "+91 74288 08884" → "tel:+917428808884"
function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
}

// A same-site page link goes through next/link; #anchors and other sites don't.
function FooterLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (href.startsWith("/") && !href.includes("#")) {
    return <Link href={href} className={className}>{children}</Link>;
  }
  const external = /^https?:\/\//i.test(href);
  return <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
}

// Admin → Website Section → Help Now → Footer (`content`); the built-in text
// when the API can't be reached.
export function Footer({ content }: { content?: HelpNowFooter | null }) {
  const f = content ?? FOOTER_DEFAULTS;
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Scroll-driven horizontal parallax (Left to Right movement on mouse scroll)
  const x = useTransform(scrollYProgress, [0, 1], ["-25%", "25%"]);
  const smoothX = useSpring(x, { stiffness: 90, damping: 25, mass: 0.5 });

  const quickLinks = f.quickLinks;
  const popularServices = f.services;
  const socials = (Object.keys(SOCIAL_ICONS) as (keyof typeof SOCIAL_ICONS)[])
    .filter((key) => f.socials[key])
    .map((key) => ({ key, href: f.socials[key], Icon: SOCIAL_ICONS[key] }));
  const apps = [
    { href: f.playStoreUrl, src: playIcon, alt: "Get it on Google Play" },
    { href: f.appStoreUrl, src: appleIcon, alt: "Download on the App Store" },
  ];
  const linkCls = "text-white/80 hover:text-[#f5a623] transition-colors duration-200 flex items-center gap-2 group w-max";

  return (
    <footer
      ref={footerRef}
      className="bg-[#0f1115] text-white/80 relative font-sans overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--font-inter), sans-serif" }}
    >
      {/* Top Accent Line - HelpNow Signature Mustard Gold */}
      <motion.div
        className="h-1 w-full bg-gradient-to-r from-[#f5a623] via-[#fbbf24] to-[#d97706] origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-0 relative z-10"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.12 }}
      >
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr]">
          {/* 1. Brand & Need Help */}
          <motion.div variants={fadeUp} className="pr-2">
            {/* Brand Logo */}
            <div className="flex items-center gap-3">
              <a href="#" className="flex items-center gap-2 text-decoration-none">
                <img
                  src="/logo.png"
                  alt="CityCalls"
                  className="h-8 w-auto object-contain filter brightness-0 invert"
                />
              </a>
              {f.brandBadge && (
                <span className="text-[11px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#f5a623]/15 text-[#f5a623] border border-[#f5a623]/30">
                  {f.brandBadge}
                </span>
              )}
            </div>

            {f.description && (
              <motion.p
                variants={fadeUp}
                className="mt-5 text-[13.5px] leading-relaxed text-white/80 max-w-sm font-medium"
              >
                {f.description}
              </motion.p>
            )}

            {/* Social Icons */}
            <motion.div variants={container} className="mt-6 flex gap-2.5">
              {socials.map(({ key, href, Icon }) => (
                <motion.a
                  key={key}
                  variants={iconPop}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  href={href}
                  {...(/^https?:\/\//i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={key}
                  className="grid place-items-center h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] text-[#f5a623] hover:bg-[#f5a623] hover:border-[#f5a623] hover:text-black transition-all duration-200 cursor-pointer"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </motion.div>

            {/* Need Help Box */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -3 }}
              className="mt-7 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-center gap-3.5 w-max pr-6 transition-transform"
            >
              <motion.img
                initial={{ rotate: -15, scale: 0.6, opacity: 0 }}
                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.2 }}
                src={callIcon}
                alt="Call"
                className="h-11 w-11 object-contain shrink-0"
              />
              <div>
                {f.helpTitle && <p className="text-white text-[12.5px] font-semibold">{f.helpTitle}</p>}
                <a
                  href={telHref(f.phone)}
                  className="text-[#f5a623] text-lg font-bold mt-0.5 tracking-wide block hover:underline"
                >
                  {f.phone}
                </a>
                {f.hours && <p className="text-white/60 text-[11px] mt-0.5 font-medium">{f.hours}</p>}
              </div>
            </motion.div>
          </motion.div>

          {/* 2. Quick Links */}
          <motion.div variants={fadeUp}>
            <h4 className="text-white font-bold text-[14.5px] tracking-wide uppercase mb-5 relative pb-2.5 inline-block">
              {f.quickLinksHeading}
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="absolute left-0 bottom-0 h-[2px] w-8 bg-[#f5a623] origin-left"
              />
            </h4>
            <motion.ul variants={container} className="space-y-3.5 text-[13.5px]">
              {quickLinks.map((item, i) => (
                <motion.li key={`${item.label}-${i}`} variants={staggerItem}>
                  <FooterLink href={item.href} className={linkCls}>
                    <ChevronRight size={13} className="text-[#f5a623] transition-transform group-hover:translate-x-1" />
                    {item.label}
                  </FooterLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* 3. Popular Services */}
          <motion.div variants={fadeUp}>
            <h4 className="text-white font-bold text-[14.5px] tracking-wide uppercase mb-5 relative pb-2.5 inline-block">
              {f.servicesHeading}
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="absolute left-0 bottom-0 h-[2px] w-8 bg-[#f5a623] origin-left"
              />
            </h4>
            <motion.ul variants={container} className="space-y-3.5 text-[13.5px]">
              {popularServices.map((s, i) => (
                <motion.li key={`${s.label}-${i}`} variants={staggerItem}>
                  <FooterLink href={s.href} className={linkCls}>
                    <ChevronRight size={13} className="text-[#f5a623] transition-transform group-hover:translate-x-1" />
                    {s.label}
                  </FooterLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* 4. Get in Touch & Download Our App */}
          <motion.div variants={fadeUp} className="relative">
            <h4 className="text-white font-bold text-[14.5px] tracking-wide uppercase mb-5 relative pb-2.5 inline-block">
              {f.contactHeading}
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="absolute left-0 bottom-0 h-[2px] w-8 bg-[#f5a623] origin-left"
              />
            </h4>
            <motion.ul variants={container} className="space-y-4 text-[13.5px]">
              <motion.li variants={staggerItem} className="flex gap-2.5 items-start">
                <Phone size={17} className="text-[#f5a623] shrink-0 mt-0.5" />
                <a href={telHref(f.phone)} className="text-white/90 hover:text-[#f5a623] transition-colors">
                  {f.phone}
                </a>
              </motion.li>
              {f.email && (
                <motion.li variants={staggerItem} className="flex gap-2.5 items-start">
                  <Mail size={17} className="text-[#f5a623] shrink-0 mt-0.5" />
                  <a href={`mailto:${f.email}`} className="text-white/90 hover:text-[#f5a623] transition-colors">
                    {f.email}
                  </a>
                </motion.li>
              )}
              {f.addresses.map(({ address }, i) => (
                <motion.li key={i} variants={staggerItem} className="flex gap-2.5 items-start">
                  <MapPin size={17} className="text-[#f5a623] shrink-0 mt-0.5" />
                  <span className="text-white/80 leading-relaxed max-w-[220px]">{address}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Download Our App */}
            {f.showApps && (
            <motion.div variants={fadeUp} className="mt-7">
              <h4 className="text-white font-bold text-[13px] tracking-wide uppercase mb-4 relative pb-2 inline-block">
                {f.appsHeading}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute left-0 bottom-0 h-[2px] w-8 bg-[#f5a623] origin-left"
                />
              </h4>
              <motion.div variants={container} className="flex gap-3">
                {apps.map((app) => (
                  <motion.a
                    key={app.alt}
                    variants={staggerItem}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href={app.href || "#"}
                    {...(/^https?:\/\//i.test(app.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block"
                  >
                    <img src={app.src} alt={app.alt} className="h-9 w-auto object-contain rounded-md" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
            )}

            {/* Subtle background map decoration */}
            <motion.img
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 0.25, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.3 }}
              src={mapIcon}
              alt="Map"
              className="absolute top-[-20px] right-[-50px] w-60 pointer-events-none hidden lg:block object-contain"
            />
          </motion.div>
        </div>

        {/* ── GIANT SIGNATURE SCROLL-DRIVEN "helpnow" WORDMARK (Left to Right Parallax) ── */}
        {f.wordmark && (
        <div className="w-full overflow-hidden flex justify-center select-none pointer-events-none mt-10 -mb-4 sm:-mb-6 md:-mb-8 leading-[0.75] relative">
          <motion.div
            style={{ x: smoothX }}
            className="flex items-center gap-10 whitespace-nowrap will-change-transform"
          >
            <span
              className="font-black text-center whitespace-nowrap lowercase tracking-tighter select-none"
              style={{
                fontSize: "clamp(90px, 20vw, 300px)",
                color: "rgba(255, 255, 255, 0.055)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {f.wordmark}
            </span>
            <span
              className="font-black text-center whitespace-nowrap lowercase tracking-tighter select-none hidden md:inline-block"
              style={{
                fontSize: "clamp(90px, 20vw, 300px)",
                color: "rgba(255, 255, 255, 0.035)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {f.wordmark}
            </span>
          </motion.div>
        </div>
        )}

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="border-t border-white/[0.07] mt-3"
        >
          <div className="pt-5 pb-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/70">
            <p>
              © {new Date().getFullYear()} <strong className="text-white">{f.brandName}</strong>{f.copyright ? ` — ${f.copyright}` : ""}
            </p>
            {f.bottomLinks.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                {f.bottomLinks.map((l, i) => (
                  <span key={`${l.label}-${i}`} className="flex items-center gap-4">
                    {i > 0 && <span className="w-px h-3 bg-[#f5a623]" />}
                    <FooterLink href={l.href} className="hover:text-[#f5a623] transition-colors">{l.label}</FooterLink>
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
