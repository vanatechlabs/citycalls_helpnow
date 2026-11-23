import { MapPin, Navigation } from "lucide-react";

// Help Now (CityCalls) offices — shown in the contact details and as the two
// maps on the contact page.
export const HELP_NOW_OFFICES = [
  {
    city: "Noida Office",
    lines: ["First Floor, A 24, A Block", "Sector 63, Noida", "Uttar Pradesh 201301"],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0020558310325!2d77.37870667495676!3d28.629700484210126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef4b0772e925%3A0x87a8c45aaafbeac6!2sCityCalls!5e0!3m2!1sen!2sin!4v1795411256827!5m2!1sen!2sin",
    directions: "https://www.google.com/maps/search/?api=1&query=CityCalls+A+24+A+Block+Sector+63+Noida+201301",
  },
  {
    city: "Ghaziabad Office",
    lines: ["Sector 10, Raj Nagar", "Ghaziabad", "Uttar Pradesh 201002"],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112024.79835134117!2d77.23935890804523!3d28.666456488559664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1e7c6d74735%3A0xf40e0c1b03cc114f!2sCityCalls!5e0!3m2!1sen!2sin!4v1784698469970!5m2!1sen!2sin",
    directions: "https://www.google.com/maps/search/?api=1&query=CityCalls+Sector+10+Raj+Nagar+Ghaziabad+201002",
  },
];

const CARD_SHADOW = "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px";

// "Visit Our Offices": two maps side by side, half each — one per office.
export function OfficesMap() {
  return (
    <section className="bg-[#fffbf2] px-4 py-14 md:px-6 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 text-center">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5a623]">Find Us</p>
          <h2 className="text-[clamp(24px,3.2vw,34px)] font-extrabold tracking-tight text-[#1a1a1a]">
            Visit Our <span className="text-[#f5a623]">Offices</span>
          </h2>
          <p className="mt-1.5 text-[13px] text-slate-500">Open Monday to Saturday, 10:00 AM – 7:00 PM.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {HELP_NOW_OFFICES.map((office) => (
            <div key={office.city} className="flex flex-col overflow-hidden rounded-2xl bg-white" style={{ boxShadow: CARD_SHADOW }}>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e08e0b]" />
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-bold text-slate-900">{office.city}</h3>
                    <p className="truncate text-[12px] text-slate-500">{office.lines.join(", ")}</p>
                  </div>
                </div>
                <a
                  href={office.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1a1a1a] px-3 py-1.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-black"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#f5a623]" /> Directions
                </a>
              </div>
              <iframe
                src={office.mapEmbed}
                title={`Help Now (CityCalls) ${office.city} on Google Maps — ${office.lines.join(", ")}`}
                className="block h-[340px] w-full border-0 md:h-[400px]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
