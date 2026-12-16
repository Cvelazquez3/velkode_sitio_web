"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/constants";

const SERVICE_MEDIA: Record<string, { image: string; speed: number }> = {
  web: {
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    speed: -40,
  },
  software: {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    speed: -20,
  },
  architecture: {
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    speed: -60,
  },
};

export default function ParallaxGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    try {
      gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current) return;
      if (typeof window !== "undefined" && window.innerWidth < 768) return;

      const ctx = gsap.context(() => {
        cardsRef.current.forEach((card, index) => {
          if (!card) return;
          const service = SERVICES[index];
          if (!service) return;
          const speed = SERVICE_MEDIA[service.id]?.speed ?? -30;

          gsap.fromTo(
            card,
            {
              yPercent: speed * 0.25,
            },
            {
              yPercent: speed * -0.25,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    } catch (err) {
      console.warn("ParallaxGallery animation skipped:", err);
    }
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 px-4 max-w-6xl mx-auto border-t border-[#25333D]/60 overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      {/* ── Section Header ── */}
      <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#182028] border border-[#25333D] text-xs font-medium text-[#CBD5E1] mb-3">
          <span>Servicios</span>
          <span className="text-[#40626B]">·</span>
          <span className="text-[#7892A9]">Soluciones Claras</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight font-heading">
          Lo que construimos para tu empresa.
        </h2>
        <p className="mt-3 text-[#CBD5E1] text-xs sm:text-sm font-normal leading-relaxed">
          Tres áreas de enfoque bien definidas. Sin complicaciones técnicas innecesarias: soluciones prácticas que resuelven los retos de tu negocio.
        </p>
      </div>

      {/* ── Parallax Cards Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start md:pt-8">
        {SERVICES.map((service, idx) => {
          const media = SERVICE_MEDIA[service.id];
          return (
            <div
              key={service.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className={`group apple-glass rounded-3xl overflow-hidden flex flex-col will-change-transform border border-[#25333D] hover:border-[#4B7784]/50 transition-colors ${
                idx === 1 ? "md:mt-12" : idx === 2 ? "md:-mt-6" : ""
              }`}
            >
              {/* Image Frame with Chrome Header */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#010508] flex flex-col justify-between">
                {/* Top Chrome Bar */}
                <div className="relative z-10 p-4 flex items-center justify-between gap-2 bg-gradient-to-b from-[#010508]/90 via-[#010508]/50 to-transparent">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-xs font-medium bg-[#182028]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#25333D] text-[#CBD5E1] shadow-md">
                    {service.badge}
                  </span>
                </div>

                {/* Background Image with Ambient Overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${media?.image ?? ""}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#010508] via-[#010508]/40 to-black/20 opacity-80" />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-[#7892A9] font-mono font-medium">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 tracking-tight font-heading">
                    {service.title}
                  </h3>
                  <p className="text-[#CBD5E1] text-xs sm:text-[13px] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-5 border-t border-[#25333D] flex flex-col gap-2">
                  {service.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs text-[#CBD5E1]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DBECFE] mt-1.5 flex-shrink-0" />
                      <span className="leading-snug">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
