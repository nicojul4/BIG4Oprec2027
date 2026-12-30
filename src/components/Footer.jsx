import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BIG4_EVENTS_DATA } from "../data/events";

gsap.registerPlugin(ScrollTrigger);

const CLOUD_PATH =
  "M 96 10 C 134 10 156 20 185 20 C 214 20 236 10 274 10 C 330 10 370 46 370 95 C 370 144 330 180 274 180 C 236 180 214 170 185 170 C 156 170 134 180 96 180 C 40 180 0 144 0 95 C 0 46 40 10 96 10 Z";

function CloudNavButton({ label, fill, textColor = "#030f2e", href, onClick }) {
  const inner = (
    <div className="footer-cloud group relative w-full aspect-[370/190] flex items-center justify-center cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.045] hover:-translate-y-1.5">
      <svg
        viewBox="0 0 370 190"
        className="absolute inset-0 w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.22)]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={CLOUD_PATH} fill={fill} />
      </svg>
      <span
        className="hero-wordmark relative z-10 text-[24px] min-[420px]:text-[30px] sm:text-[42px] md:text-[50px] lg:text-[62px] leading-none tracking-tight select-none transition-transform duration-300 group-hover:scale-105 px-2 sm:px-4 text-center"
        style={{ color: textColor }}
      >
        {label}
      </span>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block w-full focus:outline-none">
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full bg-transparent border-0 p-0 focus:outline-none"
    >
      {inner}
    </button>
  );
}

export default function Footer({ onSelectEventAndScroll, onOpenAdmin }) {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-brand-block",
        { y: 36, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            toggleActions: "play none play reverse",
          },
        }
      );

      gsap.fromTo(
        ".footer-cloud-wrap",
        {
          scale: 0.78,
          y: 44,
          rotate: (i) => (i % 2 === 0 ? -4 : 4),
          opacity: 0,
        },
        {
          scale: 1,
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: ".footer-clouds-grid",
            start: "top 95%",
            toggleActions: "play none play reverse",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-lofty-blue w-full pt-4">
      <div className="bg-navy text-white rounded-t-[28px] w-full pt-20 pb-10 overflow-hidden">
        <div className="px-4 sm:px-8 md:px-12 max-w-[1440px] mx-auto">
          {/* Top Centered Brand Block (BEM Pradita University × AKSARA) */}
          <div className="footer-brand-block flex flex-col items-center text-center mb-14 sm:mb-16">
            <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 bg-white rounded-full px-5 sm:px-9 py-3.5 sm:py-5 shadow-xl mb-6 border-2 border-white/80 max-w-full">
              <img
                src="/logo-bem.png"
                alt="BEM Pradita University"
                className="h-10 sm:h-14 md:h-16 w-auto object-contain select-none"
              />
              <span
                className="w-[1.5px] h-8 sm:h-12 bg-navy/15 shrink-0"
                aria-hidden="true"
              />
              <img
                src="/logo-aksara.png"
                alt="AKSARA"
                className="h-10 sm:h-14 md:h-16 w-auto object-contain select-none"
              />
            </div>

            <h2 className="font-bold text-2xl sm:text-3xl text-white tracking-tight mb-1.5">
              BIG 4 Campus Events
            </h2>
            <p className="text-white/60 text-xs sm:text-sm font-medium mb-1">
              BEM Pradita University &bull; Kabinet AKSARA
            </p>
            <p className="text-white/50 text-xs sm:text-sm font-medium mb-6">
              bem@pradita.ac.id
            </p>

            {/* White-Outlined Social / Quick Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {BIG4_EVENTS_DATA.map((ev) => (
                <a
                  key={ev.id}
                  href={ev.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/75 text-white text-xs font-bold hover:bg-white hover:text-navy transition-colors"
                >
                  <span>{ev.shortName}</span>
                  <i className="fa-brands fa-instagram text-sm" />
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-lofty-yellow text-lofty-yellow text-xs font-bold hover:bg-lofty-yellow hover:text-navy transition-colors cursor-pointer"
              >
                <span>Admin</span>
                <i className="fa-solid fa-sliders text-xs" />
              </button>
            </div>
          </div>

          {/* Iconic Staggered 2 — 3 — 2 Colorful Cloud Buttons */}
          <div className="footer-clouds-grid flex flex-col items-center gap-2 sm:gap-3 mb-14 max-w-[1160px] mx-auto">
            {/* Row 1: 2 Centered Clouds (Blue, Yellow) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-[780px]">
              <div className="footer-cloud-wrap">
                <CloudNavButton label="HOME" fill="#529dff" href="#home" />
              </div>
              <div className="footer-cloud-wrap">
                <CloudNavButton
                  label="ACARA"
                  fill="#f8f47c"
                  href="#acara-big4"
                />
              </div>
            </div>

            {/* Row 2: 3 Clouds (Mint, Orange, Pink) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 w-full">
              <div className="footer-cloud-wrap">
                <CloudNavButton
                  label="PKKMB"
                  fill="#53c690"
                  onClick={() => onSelectEventAndScroll("pkkmb")}
                />
              </div>
              <div className="footer-cloud-wrap">
                <CloudNavButton
                  label="CHAMPION"
                  fill="#ff742e"
                  textColor="#1e0b02"
                  onClick={() => onSelectEventAndScroll("champion")}
                />
              </div>
              <div className="footer-cloud-wrap col-span-2 sm:col-span-1 max-w-[60%] sm:max-w-none mx-auto w-full">
                <CloudNavButton
                  label="AWARDS"
                  fill="#e5a0fa"
                  onClick={() => onSelectEventAndScroll("awards")}
                />
              </div>
            </div>

            {/* Row 3: 2 Centered Clouds (Coral, Purple) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-[780px]">
              <div className="footer-cloud-wrap">
                <CloudNavButton
                  label="PRATHENTIC"
                  fill="#ff7373"
                  textColor="#290a0a"
                  onClick={() => onSelectEventAndScroll("prathentic")}
                />
              </div>
              <div className="footer-cloud-wrap">
                <CloudNavButton
                  label="DIVISI"
                  fill="#b196ff"
                  textColor="#191033"
                  href="#kuota-divisi"
                />
              </div>
            </div>
          </div>

          {/* Bottom Copyright Line */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50 font-medium">
            <span>&copy; 2027 Panitia BIG 4 Pradita University.</span>
            <span>
              PKKMB &bull; Pradita Champion &bull; Pradita Awards &bull;
              Prathentic
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
