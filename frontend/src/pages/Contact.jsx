import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MessageCircle, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Send, Loader2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CONTACT_INFO } from "@/data/siteData";
import { FadeUp, SectionLabel } from "@/components/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-elkyria-blue focus:ring-1 focus:ring-elkyria-blue transition-colors duration-300 text-sm";

const CoordCard = ({ icon: Icon, label, value, href, testid }) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
    data-testid={testid}
    className="group flex items-center gap-4 bg-elkyria-card border border-white/5 rounded-2xl p-5 hover:border-elkyria-blue/40 transition-colors duration-300"
  >
    <span className="w-12 h-12 rounded-xl bg-elkyria-blue/10 border border-elkyria-blue/20 flex items-center justify-center group-hover:bg-elkyria-blue transition-colors duration-300 shrink-0">
      <Icon className="w-5 h-5 text-elkyria-blue group-hover:text-white transition-colors duration-300" />
    </span>
    <span>
      <span className="block text-xs uppercase tracking-wider text-gray-500">{label}</span>
      <span className="block text-white font-medium mt-0.5">{value}</span>
    </span>
  </a>
);

export default function Contact() {
  const { t, lang } = useLanguage();
  const f = t("contact.form");
  const [form, setForm] = useState({ name: "", email: "", phone: "", services: [], budget: "", message: "" });
  const [sending, setSending] = useState(false);

  const toggleService = (s) =>
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(s) ? prev.services.filter((x) => x !== s) : [...prev.services, s],
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/quotes`, { ...form, lang });
      toast.success(t("contact.form.success"));
      setForm({ name: "", email: "", phone: "", services: [], budget: "", message: "" });
    } catch {
      toast.error(t("contact.form.error"));
    } finally {
      setSending(false);
    }
  };

  return (
    <section data-testid="contact-page" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-44 pb-24 sm:pb-32">
      <FadeUp>
        <SectionLabel testid="contact-label">{t("contact.label")}</SectionLabel>
        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-tight max-w-3xl">
          {t("contact.title")}
        </h1>
        <p className="mt-6 max-w-2xl text-gray-400 text-base sm:text-lg font-light leading-relaxed">{t("contact.sub")}</p>
      </FadeUp>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <FadeUp>
            <h2 className="text-xs font-semibold tracking-[0.25em] uppercase text-white/40">{t("contact.coordsTitle")}</h2>
            <div className="mt-6 space-y-4">
              <CoordCard icon={MessageCircle} label={t("contact.whatsapp")} value={CONTACT_INFO.whatsapp} href={CONTACT_INFO.whatsappLink} testid="coord-whatsapp" />
              <CoordCard icon={Phone} label={t("contact.phone")} value={CONTACT_INFO.phone} href={CONTACT_INFO.phoneLink} testid="coord-phone" />
              <CoordCard icon={Mail} label={t("contact.email")} value={CONTACT_INFO.email} href={CONTACT_INFO.emailLink} testid="coord-email" />
              <CoordCard icon={MapPin} label={t("contact.address")} value={t("contact.addressValue")} href={CONTACT_INFO.facebook} testid="coord-address" />
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">{t("contact.follow")}</p>
              <div className="flex items-center gap-3">
                <a data-testid="contact-social-facebook" href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-elkyria-blue hover:bg-elkyria-blue/10 transition-colors duration-300">
                  <Facebook className="w-4 h-4" />
                </a>
                <a data-testid="contact-social-instagram" href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-elkyria-blue hover:bg-elkyria-blue/10 transition-colors duration-300">
                  <Instagram className="w-4 h-4" />
                </a>
                <a data-testid="contact-social-youtube" href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-elkyria-blue hover:bg-elkyria-blue/10 transition-colors duration-300">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-xs font-semibold tracking-[0.25em] uppercase text-white/40">{t("contact.faqTitle")}</h2>
            <Accordion type="single" collapsible data-testid="faq-accordion" className="mt-4">
              {t("contact.faq").map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-white/5" data-testid={`faq-item-${i}`}>
                  <AccordionTrigger className="text-white text-sm font-medium text-left hover:text-elkyria-blue hover:no-underline py-4">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 text-sm font-light leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeUp>
        </div>

        <FadeUp delay={0.15} className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            data-testid="quote-form"
            className="bg-elkyria-card border border-white/5 rounded-3xl p-8 sm:p-10 space-y-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="quote-name" className="block text-xs font-semibold tracking-wider uppercase text-gray-400 mb-2">{f.name}</label>
                <input id="quote-name" data-testid="quote-name-input" required minLength={2} value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={f.namePh} className={inputCls} />
              </div>
              <div>
                <label htmlFor="quote-email" className="block text-xs font-semibold tracking-wider uppercase text-gray-400 mb-2">{f.email}</label>
                <input id="quote-email" data-testid="quote-email-input" type="email" required value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={f.emailPh} className={inputCls} />
              </div>
            </div>
            <div>
              <label htmlFor="quote-phone" className="block text-xs font-semibold tracking-wider uppercase text-gray-400 mb-2">{f.phone}</label>
              <input id="quote-phone" data-testid="quote-phone-input" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder={f.phonePh} className={inputCls} />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-gray-400 mb-3">{f.servicesLabel}</p>
              <div data-testid="quote-services" className="flex flex-wrap gap-2.5">
                {f.serviceOptions.map((s, i) => (
                  <button
                    type="button"
                    key={s}
                    data-testid={`service-pill-${i}`}
                    onClick={() => toggleService(s)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                      form.services.includes(s)
                        ? "bg-elkyria-blue text-white shadow-[0_0_15px_rgba(0,102,255,0.4)]"
                        : "border border-white/15 text-white/60 hover:text-white hover:border-white/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-gray-400 mb-3">{f.budgetLabel}</p>
              <div data-testid="quote-budgets" className="flex flex-wrap gap-2.5">
                {f.budgets.map((b, i) => (
                  <button
                    type="button"
                    key={b}
                    data-testid={`budget-pill-${i}`}
                    onClick={() => setForm({ ...form, budget: b })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                      form.budget === b
                        ? "bg-white text-[#0A0A0A]"
                        : "border border-white/15 text-white/60 hover:text-white hover:border-white/40"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="quote-message" className="block text-xs font-semibold tracking-wider uppercase text-gray-400 mb-2">{f.message}</label>
              <textarea id="quote-message" data-testid="quote-message-input" required minLength={10} rows={5} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={f.messagePh}
                className={`${inputCls} resize-none`} />
            </div>
            <button
              type="submit"
              data-testid="quote-submit-btn"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 bg-elkyria-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-elkyria-blueHover hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              {sending ? f.sending : f.submit}
            </button>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
