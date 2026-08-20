import { Link } from "react-router-dom";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CEO_PORTRAIT, ABOUT_TEAM } from "@/data/siteData";
import { FadeUp, SectionLabel } from "@/components/Reveal";
import Marquee from "@/components/Marquee";

const Chapter = ({ label, title, children }) => (
  <div>
    <FadeUp>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-3xl">
        {title}
      </h2>
    </FadeUp>
    {children}
  </div>
);

const PointList = ({ points, testid }) => (
  <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
    {points.map((p, i) => (
      <FadeUp key={p} delay={i * 0.06}>
        <div data-testid={`${testid}-${i}`} className="flex items-start gap-4 bg-elkyria-card border border-white/5 rounded-2xl p-5 hover:border-elkyria-blue/30 transition-colors duration-300">
          <Sparkles className="w-5 h-5 text-elkyria-blue shrink-0 mt-0.5" />
          <p className="text-gray-300 text-sm font-light leading-relaxed">{p}</p>
        </div>
      </FadeUp>
    ))}
  </div>
);

export default function About() {
  const { t } = useLanguage();
  return (
    <>
      <section data-testid="about-hero" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-44 pb-24">
        <FadeUp>
          <SectionLabel testid="about-label">{t("about.label")}</SectionLabel>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-tight max-w-4xl">
            {t("about.title")}
          </h1>
          <p className="mt-8 max-w-2xl text-gray-400 text-base sm:text-lg font-light leading-relaxed">{t("about.intro")}</p>
        </FadeUp>
        <FadeUp delay={0.15} className="mt-16">
          <div className="rounded-3xl overflow-hidden aspect-[21/9] relative">
            <img src={ABOUT_TEAM} alt="ELKYRIA PROD" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
          </div>
        </FadeUp>
      </section>

      <Marquee testid="about-marquee" />

      <section data-testid="about-mission" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
        <Chapter label={t("about.missionChapter")} title={t("about.missionTitle")}>
          <FadeUp delay={0.1}>
            <p className="mt-8 max-w-2xl text-gray-400 text-base sm:text-lg font-light leading-relaxed border-l-2 border-elkyria-blue pl-6">
              {t("about.missionText")}
            </p>
          </FadeUp>
          <PointList points={t("about.missionPoints")} testid="mission-point" />
        </Chapter>
      </section>

      <section data-testid="about-vision" className="bg-[#0d0d0d] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
          <Chapter label={t("about.visionChapter")} title={t("about.visionTitle")}>
            <PointList points={t("about.visionPoints")} testid="vision-point" />
          </Chapter>
        </div>
      </section>

      <section data-testid="about-ceo" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
        <FadeUp>
          <SectionLabel>{t("about.ceoChapter")}</SectionLabel>
        </FadeUp>
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <FadeUp className="lg:col-span-2">
            <blockquote data-testid="ceo-quote" className="relative">
              <span className="block text-8xl font-extrabold text-elkyria-blue/20 leading-none select-none">«</span>
              <p className="text-xl sm:text-2xl lg:text-3xl text-white font-light leading-relaxed -mt-6">
                {t("about.ceoQuote")}
              </p>
              <footer className="mt-10">
                <p className="text-2xl font-semibold text-elkyria-blue italic">Samuel</p>
                <p className="mt-2 text-white font-semibold">{t("about.ceoName")}</p>
                <p className="text-gray-500 text-sm">{t("about.ceoRole")}</p>
              </footer>
            </blockquote>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl border border-elkyria-blue/30 pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
                <img src={CEO_PORTRAIT} alt={t("about.ceoName")} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 to-transparent" />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section data-testid="about-method" className="bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
          <FadeUp>
            <SectionLabel>{t("about.methodChapter")}</SectionLabel>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              {t("about.methodTitle")}
            </h2>
          </FadeUp>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t("about.steps").map((s, i) => (
              <FadeUp key={s.num} delay={i * 0.1}>
                <div data-testid={`method-step-${i}`} className="group h-full border-t-2 border-white/10 hover:border-elkyria-blue pt-8 transition-colors duration-500">
                  <span className="text-6xl font-extrabold text-stroke group-hover:text-elkyria-blue transition-colors duration-500" style={{ WebkitTextStroke: undefined }}>
                    {s.num}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-4 text-gray-400 text-sm font-light leading-relaxed">{s.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.2} className="mt-16">
            <Link
              to="/contact"
              data-testid="about-method-cta"
              className="inline-flex items-center gap-2 bg-elkyria-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-elkyria-blueHover hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] transition-colors duration-300"
            >
              {t("nav.quote")}
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
