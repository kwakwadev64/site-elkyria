import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play, Palette, Clapperboard, Megaphone, Globe, CalendarRange, Quote, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { HERO_VIDEO, HERO_POSTER, CEO_PORTRAIT, PROJECT_MEDIA } from "@/data/siteData";
import { FadeUp, SectionLabel, Counter } from "@/components/Reveal";
import Marquee from "@/components/Marquee";

const iconMap = { palette: Palette, clapperboard: Clapperboard, megaphone: Megaphone, globe: Globe, calendar: CalendarRange };

const MaskedLine = ({ children, delay, className = "" }) => (
  <div className="overflow-hidden">
    <motion.span
      initial={{ y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`block ${className}`}
    >
      {children}
    </motion.span>
  </div>
);

const Hero = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} data-testid="hero" className="relative min-h-screen flex items-end sm:items-center overflow-hidden">
      <motion.div style={{ y: videoY }} className="absolute inset-0 scale-110">
        <video
          data-testid="hero-video"
          className="w-full h-full object-cover"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/50 to-[#0A0A0A]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/70 to-transparent" />

      <motion.div style={{ opacity: contentOpacity }} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 md:px-12 w-full pt-40 pb-24 sm:py-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          data-testid="hero-label"
          className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-elkyria-blue mb-8 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-elkyria-blue" />
          {t("hero.label")}
        </motion.p>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.95] text-white">
          <MaskedLine delay={0.3}>{t("hero.line1")}</MaskedLine>
          <MaskedLine delay={0.45} className="text-elkyria-blue">{t("hero.line2")}</MaskedLine>
          <MaskedLine delay={0.6}>{t("hero.line3")}</MaskedLine>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl text-gray-300 text-base sm:text-lg font-light leading-relaxed"
        >
          {t("hero.sub")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/contact"
            data-testid="hero-cta-quote"
            className="inline-flex items-center gap-2 bg-elkyria-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-elkyria-blueHover hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] transition-colors duration-300"
          >
            {t("hero.ctaQuote")}
            <ArrowUpRight className="w-5 h-5" />
          </Link>
          <Link
            to="/portfolio"
            data-testid="hero-cta-portfolio"
            className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/5 hover:border-white/40 transition-colors duration-300"
          >
            <Play className="w-4 h-4" />
            {t("hero.ctaPortfolio")}
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">{t("hero.scroll")}</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
};

const AboutTeaser = () => {
  const { t } = useLanguage();
  return (
    <section data-testid="home-about" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <FadeUp className="relative">
          <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border border-elkyria-blue/30 pointer-events-none" />
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md">
            <img src={CEO_PORTRAIT} alt={t("home.ceoName")} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-white font-semibold">{t("home.ceoName")}</p>
              <p className="text-elkyria-blue text-sm">{t("home.ceoRole")}</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-2 sm:right-8 bg-elkyria-blue rounded-2xl px-6 py-4 glow-blue">
            <p className="text-2xl font-extrabold text-white"><Counter value={50} suffix="+" /></p>
            <p className="text-xs text-white/80 uppercase tracking-wider">{t("home.stats")[0].l}</p>
          </div>
        </FadeUp>
        <div>
          <FadeUp>
            <SectionLabel testid="home-about-label">{t("home.aboutLabel")}</SectionLabel>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              {t("home.aboutTitle")}
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="mt-8 text-gray-400 text-base sm:text-lg font-light leading-relaxed">{t("home.aboutText")}</p>
            <Link
              to="/a-propos"
              data-testid="home-about-cta"
              className="mt-10 inline-flex items-center gap-2 text-elkyria-blue font-semibold hover:gap-4 transition-all duration-300"
            >
              {t("home.aboutCta")}
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

const Pillars = () => {
  const { t } = useLanguage();
  const pillars = t("home.pillars");
  const spans = ["md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-2"];
  return (
    <section data-testid="home-pillars" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
      <FadeUp className="max-w-2xl">
        <SectionLabel>{t("home.pillarsLabel")}</SectionLabel>
        <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          {t("home.pillarsTitle")}
        </h2>
      </FadeUp>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-6 gap-6">
        {pillars.map((p, i) => {
          const Icon = iconMap[p.icon];
          return (
            <FadeUp key={p.title} delay={i * 0.08} className={spans[i]}>
              <Link
                to="/services"
                data-testid={`pillar-card-${i}`}
                className="group block h-full bg-elkyria-card border border-white/5 rounded-3xl p-8 hover:border-elkyria-blue/40 hover:bg-[#16182b] transition-colors duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-elkyria-blue/10 border border-elkyria-blue/20 flex items-center justify-center group-hover:bg-elkyria-blue transition-colors duration-500">
                  <Icon className="w-6 h-6 text-elkyria-blue group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white flex items-center justify-between gap-4">
                  {p.title}
                  <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-elkyria-blue group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 shrink-0" />
                </h3>
                <p className="mt-3 text-gray-400 text-sm font-light leading-relaxed">{p.desc}</p>
              </Link>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
};

const FeaturedProjects = () => {
  const { t } = useLanguage();
  const featured = t("portfolio.projects").filter((p) => [1, 3, 8].includes(p.id));
  return (
    <section data-testid="home-projects" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
      <FadeUp className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel>{t("home.projectsLabel")}</SectionLabel>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-xl">
            {t("home.projectsTitle")}
          </h2>
        </div>
        <Link
          to="/portfolio"
          data-testid="home-projects-cta"
          className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/5 hover:border-elkyria-blue transition-colors duration-300"
        >
          {t("home.projectsCta")}
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </FadeUp>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((p, i) => (
          <FadeUp key={p.id} delay={i * 0.1}>
            <Link to="/portfolio" data-testid={`featured-project-${p.id}`} className="group block">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                <img
                  src={PROJECT_MEDIA[p.id].image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-elkyria-blue">
                    {t(`portfolio.filters.${p.cat}`)}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
                </div>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

const Stats = () => {
  const { t } = useLanguage();
  return (
    <section data-testid="home-stats" className="border-y border-white/5 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-20 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {t("home.stats").map((s, i) => (
          <FadeUp key={s.l} delay={i * 0.08} className="text-center lg:text-left">
            <p data-testid={`stat-value-${i}`} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white">
              <Counter value={s.v} suffix={s.s} />
            </p>
            <p className="mt-2 text-gray-500 text-sm uppercase tracking-wider">{s.l}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const { t } = useLanguage();
  return (
    <section data-testid="home-testimonials" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
      <FadeUp className="max-w-2xl">
        <SectionLabel>{t("home.testimonialsLabel")}</SectionLabel>
        <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          {t("home.testimonialsTitle")}
        </h2>
      </FadeUp>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {t("home.testimonials").map((tst, i) => (
          <FadeUp key={tst.name} delay={i * 0.1}>
            <figure data-testid={`testimonial-${i}`} className="h-full bg-elkyria-card border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-colors duration-300">
              <Quote className="w-8 h-8 text-elkyria-blue" />
              <blockquote className="mt-6 text-gray-300 font-light leading-relaxed">{tst.quote}</blockquote>
              <figcaption className="mt-8 pt-6 border-t border-white/5">
                <p className="text-white font-semibold text-sm">{tst.name}</p>
                <p className="text-elkyria-blue text-xs mt-1">{tst.role}</p>
              </figcaption>
            </figure>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutTeaser />
      <Pillars />
      <FeaturedProjects />
      <Stats />
      <Testimonials />
    </>
  );
}
