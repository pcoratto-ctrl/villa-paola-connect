import { measurementAllowed, enquiryMeasurementProperties } from "@/lib/enquiryConsent";
import { useState } from "react";
import { CalendarCheck, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import logoAsset from "@/assets/villa-paola-logo-menu.png.asset.json";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t("nav.villa"), href: "/#villa", sub: { label: t("nav.rooms"), href: "/#ambienti" } },
    { label: t("nav.sea"), href: "/#mare" },
    { label: t("nav.experiences"), href: "/#esperienze" },
    { label: t("nav.gallery"), href: "/#galleria" },
    { label: t("nav.location"), href: "/#posizione", sub: { label: t("nav.area"), href: "/#dintorni" } },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "hsl(var(--background) / 0.9)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid hsl(var(--foreground) / 0.07)",
        }}
      >
        <div className="villa-section">
          <div className="villa-container flex items-center justify-between h-16 md:h-20">
            <a href="/" aria-label="Villa Paola Caposuvero — home" className="flex items-center">
              <img
                src={logoAsset.url}
                alt="Villa Paola Caposuvero logo"
                className="h-[42px] md:h-[58px] w-auto object-contain"
              />
            </a>

            <div className="hidden xl:flex items-center gap-3 2xl:gap-7">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  <a
                    href={link.href}
                    className="text-[13px] font-medium tracking-wide text-foreground/85 transition-colors duration-300 hover:text-primary"
                  >
                    {link.label}
                  </a>
                  {link.sub && (
                    <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity">
                      <a href={link.sub.href} className="block whitespace-nowrap px-4 py-2.5 bg-background border border-border rounded-villa text-[13px] text-foreground/85 hover:text-primary">
                        {link.sub.label}
                      </a>
                    </div>
                  )}
                </div>
              ))}
              <a href="/calendario/login" className="max-w-36 text-center text-[13px] leading-snug font-medium text-muted-foreground hover:text-primary transition-colors">
                {t("nav.partnerArea")}
              </a>
              <LanguageSwitcher />
              <a
                href="/#disponibilita" onClick={async () => { if (await measurementAllowed()) window.__lovableEvents?.track?.("project.availability_cta_clicked", enquiryMeasurementProperties(i18n.language)); }}
                className="inline-flex shrink-0 items-center gap-2 px-4 py-2.5 rounded-villa bg-primary text-primary-foreground text-sm font-semibold transition-colors hover:bg-primary/90"
              >
                <CalendarCheck className="w-4 h-4" strokeWidth={1.5} />
                {t("nav.checkAvailability")}
              </a>
            </div>

            <div className="xl:hidden flex items-center gap-2">
              <LanguageSwitcher />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-foreground"
                aria-label={t("nav.menu")}
              >
                {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl pt-20 pb-8 overflow-y-auto"
          >
            <div className="villa-section flex flex-col gap-6 pt-8">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-3xl text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                  {link.sub && (
                    <a href={link.sub.href} onClick={() => setMobileOpen(false)} className="block mt-2 text-sm text-muted-foreground hover:text-primary">
                      {link.sub.label}
                    </a>
                  )}
                </div>
              ))}
              <a href="/calendario/login" onClick={() => setMobileOpen(false)} className="text-base text-muted-foreground hover:text-primary transition-colors">
                {t("nav.partnerArea")}
              </a>
              <div className="pt-2">
                <LanguageSwitcher />
              </div>
              <a
                href="/#disponibilita"
                onClick={async () => { setMobileOpen(false); if (await measurementAllowed()) window.__lovableEvents?.track?.("project.availability_cta_clicked", enquiryMeasurementProperties(i18n.language)); }}
                className="mt-4 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-villa bg-primary text-primary-foreground text-base font-medium"
              >
                <CalendarCheck className="w-5 h-5" strokeWidth={1.5} />
                {t("nav.checkAvailability")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
