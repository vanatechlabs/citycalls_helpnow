import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { fetchHelpNowHome } from "@/lib/api/helpNowHome";
import { HelpNowContact } from "@/components/contact/HelpNowContact";
import { OfficesMap } from "@/components/contact/OfficesMap";
import { SeoJsonLd } from "@/components/seo/SeoJsonLd";
import { buildHelpNowMetadata } from "@/lib/seo/helpNowSeo";

const title = "Contact Help Now | House Help & Home Cleaning in Delhi NCR";
const description =
  "Call, WhatsApp or message Help Now by CityCalls. Offices in Sector 63, Noida and Sector 10, Raj Nagar, Ghaziabad — open Monday to Saturday, 10 AM to 7 PM.";

// Admin → SEO Manager → "Help Now — Contact Us" overrides these.
export function generateMetadata(): Promise<Metadata> {
  return buildHelpNowMetadata("/contact", {
    title,
    description,
    alternates: { canonical: "/contact" },
    openGraph: { title, description, url: "/contact" },
  });
}

export default async function HelpNowContactPage() {
  // Admin → Help Now → Footer (null keeps the built-in footer).
  const home = await fetchHelpNowHome();
  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900" style={{ fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif" }}>
      <SeoJsonLd path="/contact" />
      <Navbar />

      {/* Hero — same treatment as the service pages: photo, dark text on its light side */}
      <section
        className="relative overflow-hidden bg-[#fffaf2] bg-cover bg-[70%_center] pt-[76px]"
        style={{ backgroundImage: "url(/assets/Banner/h1.png)" }}
        role="img"
        aria-label="Help Now helper cleaning a table in a Delhi NCR home"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="max-w-xl">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#b5730f]">Contact Help Now</p>
            <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-[#0f172a] md:text-[44px]">
              We&apos;re here <span className="text-[#f5b400]">to help</span>
            </h1>
            <p className="mt-4 max-w-lg text-[14px] font-semibold leading-relaxed text-slate-700 md:text-[15px]">
              Have a question about a booking or a service? Call, WhatsApp or send us a message — our team replies within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <HelpNowContact />
      <OfficesMap />
      <Footer content={home?.footer} />
    </div>
  );
}
