import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Reveal from "@/components/restyle/Reveal";
import { areaGuideContent } from "@/lib/areaGuideContent";

const B = "/images/villa-paola-restyle";

export default function ExploreAreaSection() {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith("en") ? "en" : "it";
  const guide = areaGuideContent[locale];
  const isEn = locale === "en";

  const intro = isEn
    ? "Four places within a short drive of Villa Paola: thermal baths, a hilltop village on the Tyrrhenian, a local winery and Gizzeria's kitesurfing shoreline."
    : "Quattro luoghi raggiungibili in auto da Villa Paola: terme, un borgo sul Tirreno, una cantina del territorio e il litorale kitesurf di Gizzeria.";

  const photoAlt = isEn
    ? "View of the Tyrrhenian Sea from the terrace of Villa Paola Caposuvero"
    : "Vista sul Mar Tirreno dalla terrazza di Villa Paola Caposuvero";

  const photoCaption = isEn
    ? "The sea from the villa, the starting point for each outing"
    : "Il mare dalla villa, punto di partenza di ogni uscita";

  const distanceNote = isEn
    ? "Indicative road distances from Villa Paola; the illustrative map and official links are in the guide."
    : "Distanze stradali indicative da Villa Paola; la mappa illustrativa e i link ufficiali sono nella guida.";

  const ctaLabel = isEn ? "Read the local guide" : "Apri la guida ai dintorni";

  return (
    <section id="dintorni" className="villa-section py-24 md:py-32 bg-secondary/40 border-y border-border/60">
      <div className="villa-container">
        <Reveal className="max-w-3xl">
          <p className="eyebrow mb-5">{isEn ? "Around Gizzeria" : "Nei dintorni"}</p>
          <h2 className="font-display font-medium text-[2.4rem] sm:text-5xl lg:text-6xl leading-[1.04] mb-6">
            {isEn ? (
              <>
                Explore <span className="italic font-normal text-primary">the area</span>
              </>
            ) : (
              <>
                Da scoprire <span className="italic font-normal text-primary">nei dintorni</span>
              </>
            )}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">{intro}</p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mt-12 lg:mt-16 items-start">
          <Reveal className="lg:col-span-5">
            <figure>
              <img
                src={`${B}/vista-mare-dalla-terrazza.webp`}
                alt={photoAlt}
                width={1920}
                height={1440}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-villa"
              />
              <figcaption className="mt-3 font-display italic text-lg text-muted-foreground">
                {photoCaption}
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="border-t border-border/70">
              {guide.places.map((place, index) => (
                <li key={place.id} className="border-b border-border/70">
                  <Link
                    to={`${guide.path}#${place.id}`}
                    className="group grid sm:grid-cols-[3.25rem_1fr] gap-x-5 gap-y-1.5 py-6"
                  >
                    <span
                      className="font-display italic text-2xl text-villa-brass leading-none pt-1.5"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-3xl text-foreground group-hover:text-primary transition-colors">
                        {place.name}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                        {place.category} · {place.locality} · {place.roadDistance}
                      </p>
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mt-2.5 max-w-xl">
                        {place.paragraphs[0]}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-xs leading-relaxed text-muted-foreground mt-4 max-w-xl">{distanceNote}</p>

            <Link
              to={guide.path}
              className="mt-8 inline-flex items-center gap-2.5 rounded-villa bg-primary text-primary-foreground px-7 py-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              {ctaLabel}
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
