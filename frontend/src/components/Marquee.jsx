import { useLanguage } from "@/i18n/LanguageContext";

export default function Marquee({ testid = "marquee" }) {
  const { t } = useLanguage();
  const items = t("marquee");
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <section data-testid={testid} className="border-y border-white/5 py-6 overflow-hidden pause-on-hover bg-[#0A0A0A]">
      <div className="flex w-max animate-marquee items-center">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="text-white/35 text-sm sm:text-base font-medium uppercase tracking-[0.3em] whitespace-nowrap px-8">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-elkyria-blue shrink-0" />
          </span>
        ))}
      </div>
    </section>
  );
}
