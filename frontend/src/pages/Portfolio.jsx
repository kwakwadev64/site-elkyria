import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PROJECT_MEDIA } from "@/data/siteData";
import { FadeUp, SectionLabel } from "@/components/Reveal";

export default function Portfolio() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const projects = t("portfolio.projects");
  const filters = t("portfolio.filters");
  const filtered = filter === "all" ? projects : projects.filter((p) => p.cat === filter);

  return (
    <section data-testid="portfolio-page" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-44 pb-24 sm:pb-32">
      <FadeUp>
        <SectionLabel testid="portfolio-label">{t("portfolio.label")}</SectionLabel>
        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-tight">
          {t("portfolio.title")}
        </h1>
        <p className="mt-6 max-w-2xl text-gray-400 text-base sm:text-lg font-light leading-relaxed">{t("portfolio.sub")}</p>
      </FadeUp>

      <FadeUp delay={0.1} className="mt-12">
        <div data-testid="portfolio-filters" className="flex flex-wrap gap-3">
          {Object.entries(filters).map(([key, label]) => (
            <button
              key={key}
              data-testid={`filter-${key}`}
              onClick={() => setFilter(key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                filter === key
                  ? "bg-elkyria-blue text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]"
                  : "border border-white/15 text-white/60 hover:text-white hover:border-white/40"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </FadeUp>

      <motion.div layout data-testid="portfolio-grid" className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => {
            const media = PROJECT_MEDIA[p.id];
            return (
              <motion.article
                layout
                key={p.id}
                data-testid={`project-card-${p.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-elkyria-card border border-white/5 rounded-3xl overflow-hidden hover:border-elkyria-blue/40 transition-colors duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {media.video ? (
                    <video
                      data-testid={`project-video-${p.id}`}
                      src={media.video}
                      poster={media.image}
                      controls
                      preload="none"
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={media.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  {!media.video && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  )}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#0A0A0A]/70 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-elkyria-blue">
                    {media.video && <Play className="w-3 h-3" />}
                    {filters[p.cat]}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white leading-snug">{p.title}</h3>
                  <p className="mt-2 text-gray-400 text-sm font-light leading-relaxed">{p.desc}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span>{p.client}</span>
                    <span className="text-elkyria-blue font-semibold">{p.year}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
