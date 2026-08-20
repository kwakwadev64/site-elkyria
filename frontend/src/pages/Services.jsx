import { Link } from "react-router-dom";
import { Palette, Clapperboard, Megaphone, Globe, CalendarRange, CheckCircle2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SERVICE_IMAGES } from "@/data/siteData";
import { FadeUp, SectionLabel } from "@/components/Reveal";

const iconMap = { palette: Palette, clapperboard: Clapperboard, megaphone: Megaphone, globe: Globe, calendar: CalendarRange };

export default function Services() {
  const { t } = useLanguage();
  const items = t("services.items");

  return (
    <>
      <section data-testid="services-hero" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-44 pb-16">
        <FadeUp>
          <SectionLabel testid="services-label">{t("services.label")}</SectionLabel>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-tight max-w-4xl">
            {t("services.title")}
          </h1>
        </FadeUp>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {items.map((s, i) => {
          const Icon = iconMap[s.icon];
          const reversed = i % 2 === 1;
          return (
            <section
              key={s.num}
              data-testid={`service-section-${i}`}
              className={`py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i > 0 ? "border-t border-white/5" : ""}`}
            >
              <FadeUp className={reversed ? "lg:order-2" : ""}>
                <div className="relative group">
                  <div className={`absolute -top-4 ${reversed ? "-right-4" : "-left-4"} w-full h-full rounded-3xl border border-elkyria-blue/30 pointer-events-none`} />
                  <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                    <img
                      src={SERVICE_IMAGES[i]}
                      alt={s.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 to-transparent" />
                    <span className="absolute top-6 left-6 text-6xl font-extrabold text-white/10">{s.num}</span>
                  </div>
                </div>
              </FadeUp>
              <div className={reversed ? "lg:order-1" : ""}>
                <FadeUp>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-elkyria-blue/10 border border-elkyria-blue/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-elkyria-blue" />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.25em] uppercase text-white/30">{s.num}</span>
                  </div>
                  <h2 className="mt-8 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">{s.title}</h2>
                  <p className="mt-4 text-elkyria-blue font-medium">{s.tagline}</p>
                  <p className="mt-6 text-gray-400 text-base font-light leading-relaxed">{s.desc}</p>
                </FadeUp>
                <FadeUp delay={0.1}>
                  <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                        <CheckCircle2 className="w-5 h-5 text-elkyria-blue shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    data-testid={`service-cta-${i}`}
                    className="mt-10 inline-flex items-center gap-2 text-elkyria-blue font-semibold hover:gap-4 transition-all duration-300"
                  >
                    {t("services.cta")}
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </FadeUp>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
