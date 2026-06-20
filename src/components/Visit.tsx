import { useGsapContext } from "@/hooks/useGsapContext";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { MapPin, Clock } from "lucide-react";
import { visit } from "@/data/content";

export default function Visit() {
  const ref = useGsapContext<HTMLElement>(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      "[data-visit-clip]",
      { clipPath: "inset(100% 0 0 0)" },
      {
        clipPath: "inset(0% 0 0 0)",
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      },
    );
  }, []);

  return (
    <section ref={ref} id="visit" className="bg-background py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="font-mono-label text-mutedtext">{visit.label}</span>
          <h2 className="font-display text-[14vw] sm:text-6xl md:text-7xl leading-[0.95] mt-3">
            {visit.titleStart} <span className="italic text-caramel">{visit.titleAccent}</span>
          </h2>

          <div className="mt-12 space-y-10">
            <div>
              <div className="flex items-center gap-2 font-mono-label text-mutedtext">
                <MapPin className="size-3.5" /> Address
              </div>
              <p className="font-display text-2xl mt-2 leading-snug">
                {visit.addressLines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < visit.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono-label text-mutedtext">
                <Clock className="size-3.5" /> Hours
              </div>
              <div className="mt-2 font-display text-2xl space-y-1 leading-snug">
                {visit.hours.map((h, i) => (
                  <div key={i}>
                    {h.days} <span className="text-mutedtext">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <a
              href={visit.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-primary"
            >
              {visit.directionsLabel} <span className="arrow">→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-5 gap-4">
          <div data-visit-clip className="md:col-span-3 aspect-[4/5] rounded-md overflow-hidden">
            <img
              src={visit.interiorImage}
              alt={visit.interiorImageAlt}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <div className="md:col-span-2 aspect-[4/5] rounded-md overflow-hidden bg-espresso text-cream relative grain">
            <iframe
              title="Map"
              src={visit.mapEmbedUrl}
              className="size-full grayscale invert opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
