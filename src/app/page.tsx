"use client";

import { useState, useEffect, CSSProperties } from "react";

/* -------------------------------------------------------------------------- */
/*  SWM logo — inline SVG, uses currentColor so we can style via className     */
/* -------------------------------------------------------------------------- */

function SwmLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 752 768"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M559.782 530.245c5.671 12.794 11.184 25.244 17.068 38.535 4.162-6.516 6.023-13.044 8.583-19.194 14.584-35.039 29.006-70.146 43.345-105.287 1.365-3.344 3.305-4.534 6.761-4.486 9.828.135 19.66.018 29.49.082 1.876.012 4.521-.605 4.836 2.181.308 2.724-2.285 2.756-4.173 3.269-8.324 2.258-11.539 5.722-11.467 14.6.155 18.981.773 37.96 1.378 56.934.403 12.643.933 25.288 1.737 37.911.655 10.294.471 20.632 1.794 30.894.882 6.846 4.17 11.415 11.078 13.088 2.047.495 4.888.728 4.619 3.569-.313 3.312-3.429 2.57-5.59 2.579-14.661.057-29.323.023-43.985-.051-2.069-.01-4.819.438-5.195-2.535-.344-2.725 2.322-2.825 4.123-3.446 7.852-2.706 10.967-6.373 10.737-14.755-.604-21.972-1.634-43.932-2.437-65.9-.603-16.474-1.122-32.951-1.664-49.428-.054-1.63-.008-3.263-1.078-5.18-2.975 7.093-6.007 14.164-8.916 21.284-15.366 37.607-30.7 75.226-46.048 112.84-1.062 2.603-1.751 5.488-5.561 5.41-3.6-.074-4.054-2.944-5.089-5.31-18.961-43.317-37.906-86.642-56.86-129.963-.453-1.035-.968-2.042-1.841-3.874-1.916 9.209-1.436 17.705-1.919 26.059-1.536 26.589-2.406 53.217-3.402 79.834-.198 5.299-.267 10.611.983 15.893 1.602 6.775 5.207 11.366 12.129 13.15 1.849.477 4.322.906 3.804 3.683-.445 2.387-2.754 2.168-4.495 2.166-12.155-.014-24.31-.129-36.466-.223-1.428-.011-2.735-.383-2.957-2.047-.214-1.602.82-2.518 2.21-2.873 13.514-3.454 15.558-14.493 16.211-25.707 1.462-25.098 2.261-50.235 3.418-75.352.514-11.145 1.444-22.273 1.822-33.421.408-12.053-2.306-15.801-13.58-20.038-1.468-.552-3.031-1.131-2.928-2.921.129-2.247 2.057-2.348 3.743-2.351 10.996-.019 21.993.066 32.988-.016 3.752-.028 4.632 2.786 5.744 5.321 7.495 17.078 14.929 34.182 22.371 51.283 4.85 11.145 9.679 22.299 14.677 33.792z" />
      <path d="M381.983 586.919c-11.437-32.033-22.735-63.698-34.373-96.317-3.539 6.264-4.964 12.358-7.024 18.148-11.163 31.373-22.17 62.8-33.177 94.228-.842 2.405-1.827 4.187-4.777 4.164-2.909-.023-3.935-1.723-4.782-4.162-15.358-44.203-30.76-88.391-46.209-132.562-1.646-4.706-3.398-9.373-5.838-13.778-3.043-5.497-7.034-9.653-13.324-11.228-1.741-.436-3.956-.736-3.678-3.235.28-2.516 2.503-2.303 4.3-2.307 16.331-.029 32.662-.031 48.993-.003 1.792.003 3.971-.228 4.384 2.244.369 2.211-1.377 2.868-3.108 3.069-8.516.988-13.065 5.461-9.137 17.847 6.439 20.31 13.64 40.379 20.586 60.527 4.613 13.381 9.329 26.726 14.033 40.075.479 1.358.611 2.936 2.465 4.241 2.474-6.833 4.939-13.471 7.286-20.15 7.672-21.836 15.266-43.7 22.99-65.519 1.058-2.99 1.174-5.7-.002-8.68-2.139-5.417-3.962-10.951-6.551-16.196-2.93-5.933-6.863-10.609-13.672-12.149-1.694-.384-3.377-1.151-3.049-3.266.345-2.221 2.341-2.057 3.977-2.06 16.331-.025 32.662-.029 48.993.005 1.788.003 4.114-.194 4.118 2.427.003 2.373-2.25 2.498-4.019 2.941-9.359 2.344-12.254 6.342-9.455 15.013 11.659 36.113 25 71.639 37.914 108.44 3.306-6.3 4.891-12.153 6.845-17.84 9.574-27.87 19.09-55.759 28.623-83.643.921-2.694 1.482-5.441 1.55-8.313.186-7.83-1.883-10.768-9.424-13.123-.318-.1-.639-.189-.955-.293-1.958-.643-4.976-.572-4.43-3.58.526-2.895 3.462-1.971 5.465-2.002 6.831-.107 13.664-.046 20.497-.038 5.165.005 10.331.004 15.496.056 1.608.016 3.067.533 3.276 2.392.187 1.661-1.101 2.412-2.426 2.702-10.213 2.236-14.977 10.082-18.628 18.652-6.791 15.94-11.667 32.59-17.406 48.92-10.487 29.843-20.731 59.771-31.063 89.668-.839 2.427-1.602 4.756-4.873 4.795-3.268.039-4.093-2.185-4.934-4.67-1.71-5.048-3.55-10.052-5.476-15.441z" />
      <path d="M174.887 446.009c-11.887-2.945-23.153-3.002-33.811 3.007-15.524 8.752-17.795 30.776-4.35 42.556 8.942 7.834 19.883 12.04 30.68 16.456 10.021 4.099 20.048 8.154 29.462 13.592 16.967 9.802 25.41 24.261 23.264 43.92-2.053 18.807-13.34 30.733-30.465 37.416-16.92 6.604-34.264 5.757-51.604 1.89-8.774-1.957-17.379-4.569-25.942-7.339-4.028-1.303-5.928-3.386-6.18-7.786-.62-10.802-1.732-21.575-2.608-32.363-.166-2.048-1.173-4.748 1.989-5.264 2.854-.467 3.279 2.064 4.005 4.154 4.847 13.956 11.977 26.317 24.316 35.139 14.444 10.326 37.705 11.937 51.65 3.416 18.216-11.131 19.282-36.041 2.118-48.719-11.563-8.541-25.198-12.764-38.154-18.394-7.033-3.056-14.041-6.125-20.483-10.338-14.748-9.644-22.867-22.938-20.649-40.841 2.272-18.329 13.204-30.085 30.477-36.023 17.385-5.976 34.782-4.652 52.085.426 5.267 1.546 10.423 3.47 15.621 5.247 2.667.911 3.787 2.744 4.019 5.63.797 9.947 1.908 19.868 2.75 29.811.165 1.948 1.25 4.715-1.867 5.405-2.951.654-3.508-1.963-4.175-3.968-2.982-8.956-7.397-17.109-13.491-24.323-4.941-5.846-10.934-10.207-18.66-12.707z" />
      <path d="M498.189 253.857c15.74 21.353 10.292 47.495-12.049 58.289-14.066 6.795-27.825 5.42-39.888-4.267-12.177-9.779-16.93-23.006-13.117-38.411 3.644-14.726 13.367-24.054 28.051-27.547 14.379-3.42 26.57 1.277 37.003 11.936z" />
      <path d="M280.355 303.602c-11.118-14.016-12.65-30.162-4.381-44.02 8.027-13.453 23.882-20.922 38.669-18.216 16.79 3.072 29.3 16.294 31.416 33.203 1.934 15.452-7.102 31.079-22.033 38.104-14.646 6.891-31.973 3.383-43.671-9.071z" />
      <path d="M384.945 226c.016-14.333.021-28.166.058-41.998.007-2.666-.322-5.691 3.65-5.826 4.032-.136 4.397 2.628 4.396 5.734-.027 62.996-.034 125.993-.05 188.99 0 .832-.051 1.666-.116 2.495-.187 2.38-1.439 3.597-3.874 3.626-2.434.03-3.754-1.12-3.918-3.532-.09-1.328-.093-2.664-.093-3.996-.021-48.331-.036-96.662-.053-145.493z" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chakra definitions — top of page (root) → bottom (crown)                   */
/* -------------------------------------------------------------------------- */

type Chakra = {
  id: string;
  name: string;
  sanskrit: string;
  keyword: string;
  color: string;
};

const CHAKRAS: Chakra[] = [
  { id: "root",      name: "Root",      sanskrit: "Muladhara",   keyword: "Grounding",     color: "#ff5a7a" },
  { id: "sacral",    name: "Sacral",    sanskrit: "Svadhisthana", keyword: "Creativity",   color: "#ff9a5a" },
  { id: "solar",     name: "Solar",     sanskrit: "Manipura",    keyword: "Power",         color: "#f4cf5c" },
  { id: "heart",     name: "Heart",     sanskrit: "Anahata",     keyword: "Love",          color: "#6fd6a7" },
  { id: "throat",    name: "Throat",    sanskrit: "Vishuddha",   keyword: "Expression",    color: "#5ec1ef" },
  { id: "third-eye", name: "Third Eye", sanskrit: "Ajna",        keyword: "Intuition",     color: "#8c82ff" },
  { id: "crown",     name: "Crown",     sanskrit: "Sahasrara",   keyword: "Consciousness", color: "#c98cea" },
];

const chakraVar = (color: string): CSSProperties =>
  ({ ["--chakra" as string]: color } as CSSProperties);

/** Neighboring chakra CSS vars for seam fades (top = previous, bottom = next). */
const neighborVars = (prev?: string | null, next?: string | null): CSSProperties =>
  ({
    ...(prev ? { ["--prev-chakra" as string]: prev } : {}),
    ...(next ? { ["--next-chakra" as string]: next } : {}),
  } as CSSProperties);

/** Dominant chakra ambient + top/bottom fade seams. */
function SectionBackdrop({
  prev,
  next,
}: {
  prev?: string | null;
  next?: string | null;
}) {
  return (
    <>
      <div className="section-bg" aria-hidden />
      {prev && <div className="section-seam-top" aria-hidden />}
      {next && <div className="section-seam-bottom" aria-hidden />}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Line icons — thin, modern                                                  */
/* -------------------------------------------------------------------------- */

const Icon = {
  Sparkle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
    </svg>
  ),
  Wave: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />
      <path d="M3 17c2-4 4-4 6 0s4 4 6 0 4-4 6 0" opacity=".5" />
    </svg>
  ),
  Moon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  ),
  Leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M5 19c4-10 10-14 15-14-1 8-5 14-14 15a3 3 0 0 1-1-1Z" />
      <path d="M5 19C8 16 11 13 14 10" />
    </svg>
  ),
  Flame: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M12 3c2 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 -3Z" />
    </svg>
  ),
  Circle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" opacity=".5" />
    </svg>
  ),
  Hands: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M9 11V6a1.5 1.5 0 1 1 3 0v5" />
      <path d="M12 11V5a1.5 1.5 0 1 1 3 0v6" />
      <path d="M15 11V7a1.5 1.5 0 1 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-2a1.5 1.5 0 1 1 3 0" />
    </svg>
  ),
  Arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}
         strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
};

/* -------------------------------------------------------------------------- */
/*  Flower of Life — sacred geometry backdrop                                  */
/* -------------------------------------------------------------------------- */

function FlowerOfLife({ className, opacity = 0.08 }: { className?: string; opacity?: number }) {
  const r = 40;
  const centers: [number, number][] = [[0, 0]];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    centers.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    centers.push([Math.cos(a) * r * Math.sqrt(3), Math.sin(a) * r * Math.sqrt(3)]);
  }
  return (
    <svg viewBox="-120 -120 240 240" className={className} style={{ opacity }}>
      <g fill="none" stroke="currentColor" strokeWidth="0.6">
        {centers.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
        <circle cx="0" cy="0" r={r * 2} />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scroll-synced chakra navigator                                             */
/* -------------------------------------------------------------------------- */

function ChakraNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const ids = CHAKRAS.map((c) => c.id);
      let current = 0;
      const y = window.scrollY + window.innerHeight * 0.4;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Chakra navigation"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
    >
      {CHAKRAS.map((c, i) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          className="group flex items-center gap-3"
          aria-label={c.name}
        >
          <span
            className="text-[11px] tracking-[0.25em] uppercase opacity-0 group-hover:opacity-60 transition-opacity"
            style={{ color: c.color }}
          >
            {c.name}
          </span>
          <span
            className={`chakra-nav-dot ${active === i ? "active" : ""}`}
            style={{ ["--dot-color" as string]: c.color } as CSSProperties}
          />
        </a>
      ))}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Top navigation                                                             */
/* -------------------------------------------------------------------------- */

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-blur border-b border-white/5" : ""
      }`}
      style={chakraVar("var(--c-root)")}
    >
      <div className="max-w-7xl mx-auto px-8 py-8 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="Sync — home">
          <SwmLogo className="w-24 h-24 text-white/90 transition-colors hover:text-white" />
          <span className="sr-only">Sync</span>
        </a>
        <div className="hidden md:flex items-center gap-10">
          <a href="#sacral" className="text-sm text-white/60 hover:text-white transition-colors">
            Features
          </a>
          <a href="#solar" className="text-sm text-white/60 hover:text-white transition-colors">
            How it works
          </a>
          <a href="#crown" className="text-sm text-white/60 hover:text-white transition-colors">
            Mission
          </a>
          <a href="#crown" className="btn btn-ghost text-sm py-2.5 px-5">
            Early access
          </a>
        </div>
        <button className="md:hidden text-white/70">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero — Root chakra (grounding)                                             */
/* -------------------------------------------------------------------------- */

function AuraOrb() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[460px] md:h-[460px]">
      {/* concentric breathing rings */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/10 animate-breathe"
          style={{
            inset: i * 18,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${8 + i}s`,
          }}
        />
      ))}

      {/* sacred geometry */}
      <div className="absolute inset-0 flex items-center justify-center text-white animate-spin-slow">
        <FlowerOfLife className="w-[88%] h-[88%]" opacity={0.07} />
      </div>
      <div className="absolute inset-0 flex items-center justify-center text-white animate-spin-reverse">
        <FlowerOfLife className="w-[60%] h-[60%]" opacity={0.05} />
      </div>

      {/* chakra column passing through the orb */}
      <div
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,90,122,0) 0%, rgba(255,90,122,.5) 8%, rgba(255,154,90,.5) 24%, rgba(244,207,92,.5) 38%, rgba(111,214,167,.5) 52%, rgba(94,193,239,.5) 66%, rgba(140,130,255,.5) 80%, rgba(201,140,234,.5) 92%, rgba(201,140,234,0) 100%)",
        }}
      />

      {/* seven chakra beads along the column */}
      {CHAKRAS.map((c, i) => (
        <div
          key={c.id}
          className="absolute left-1/2 -translate-x-1/2 animate-shimmer"
          style={{
            top: `${8 + i * 12.5}%`,
            animationDelay: `${i * 0.25}s`,
          }}
        >
          <span
            className="block w-2.5 h-2.5 rounded-full"
            style={{
              background: c.color,
              boxShadow: `0 0 14px ${c.color}, 0 0 28px ${c.color}80`,
            }}
          />
        </div>
      ))}

      {/* center glow */}
      <div
        className="absolute inset-[38%] rounded-full blur-2xl animate-breathe"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.65), rgba(255,255,255,0) 70%)",
        }}
      />
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="root"
      className="section relative min-h-screen flex items-center pt-48 pb-24 px-6"
      style={{ ...chakraVar("#ff5a7a"), ...neighborVars(null, "#ff9a5a") }}
    >
      <SectionBackdrop next="#ff9a5a" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center w-full">
        <div className="animate-fade-up">
          <div className="flex items-center gap-3 mb-10">
            <span className="chakra-dot" />
            <span className="eyebrow">I. Root · Grounding</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Live in{" "}
            <span className="display accent-text">sync</span>
            <br />
            with your body&apos;s{" "}
            <span className="display italic text-white/90">energy</span>.
          </h1>

          <p className="mt-8 text-lg text-white/70 leading-relaxed max-w-xl font-light">
            An AI-powered cycle companion that translates your hormonal rhythms into
            gentle, personal daily guidance — tuned to every center of your body, from
            the ground you stand on to the sky above.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a href="#crown" className="btn btn-primary">
              Begin your alignment
              <span className="opacity-70">{Icon.Arrow}</span>
            </a>
            <a href="#sacral" className="btn btn-ghost">
              Explore the journey
            </a>
          </div>

          <div className="mt-16 flex items-center gap-10 text-white/55">
            <div>
              <div className="text-2xl font-light text-white">10,000+</div>
              <div className="eyebrow mt-1">on the waitlist</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <div className="text-2xl font-light text-white">7</div>
              <div className="eyebrow mt-1">energy centers</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <div className="text-2xl font-light text-white">4</div>
              <div className="eyebrow mt-1">cycle phases</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <AuraOrb />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-[11px] tracking-[0.3em] uppercase">
        scroll to ascend
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sacral — features preview (flow, creativity)                               */
/* -------------------------------------------------------------------------- */

function SacralSection() {
  const features = [
    { title: "AI daily guidance", desc: "Personal nudges for food, movement, rest, and focus — shaped by your phase.", icon: Icon.Sparkle },
    { title: "Aura rhythm view",  desc: "A flowing visualization of where you are in your cycle and what is rising next.", icon: Icon.Wave },
    { title: "Phase nutrition",   desc: "Nourishment-first food guidance over calorie counting.",                            icon: Icon.Leaf },
    { title: "Medication mapping",desc: "See how treatments and cycle phases interact over time.",                          icon: Icon.Flame },
    { title: "Circle of support", desc: "Share science-informed nudges with partners, family, or friends — on your terms.",  icon: Icon.Hands },
    { title: "Pattern learning",  desc: "Sync learns your unique rhythms — when you feel steady, soft, bright, or quiet.",   icon: Icon.Circle },
  ];

  return (
    <section
      id="sacral"
      className="section py-40 px-6"
      style={{ ...chakraVar("#ff9a5a"), ...neighborVars("#ff5a7a", "#f4cf5c") }}
    >
      <SectionBackdrop prev="#ff5a7a" next="#f4cf5c" />
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-[auto_1fr] gap-12 md:gap-20 mb-20 items-end">
          <div className="flex items-center gap-3">
            <span className="chakra-dot" />
            <span className="eyebrow">II. Sacral · Flow</span>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight max-w-3xl">
              Your cycle,{" "}
              <span className="display accent-text">translated</span>{" "}
              into everyday life.
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div key={i} className="card p-7">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center mb-6"
                style={{
                  border: "1px solid color-mix(in srgb, var(--chakra) 40%, transparent)",
                  color: "var(--chakra)",
                }}
              >
                {f.icon}
              </div>
              <h3 className="text-lg font-normal mb-2">{f.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed font-light">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Solar — how it works (power, clarity)                                      */
/* -------------------------------------------------------------------------- */

function SolarSection() {
  const steps = [
    { num: "01", title: "Attune",  desc: "Log your cycle, symptoms, moods, and habits. Sync listens without judgment." },
    { num: "02", title: "Align",   desc: "Our AI weaves your hormonal phases together with your personal patterns." },
    { num: "03", title: "Unfold",  desc: "Receive gentle, daily guidance across food, movement, rest, and connection." },
  ];

  return (
    <section
      id="solar"
      className="section py-40 px-6"
      style={{ ...chakraVar("#f4cf5c"), ...neighborVars("#ff9a5a", "#6fd6a7") }}
    >
      <SectionBackdrop prev="#ff9a5a" next="#6fd6a7" />
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <span className="chakra-dot" />
          <span className="eyebrow">III. Solar · Clarity</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] max-w-xl">
              Beyond tracking.{" "}
              <span className="display accent-text italic">Into guidance.</span>
            </h2>
            <p className="mt-8 text-white/65 max-w-lg font-light leading-relaxed">
              Most apps stop at symptoms. Sync translates your body&apos;s patterns into
              a quiet, intelligent practice — so each day meets you where you are.
            </p>

            <div className="mt-12 space-y-10">
              {steps.map((s) => (
                <div key={s.num} className="flex gap-6 items-start">
                  <div
                    className="display text-4xl text-white/80 w-14 shrink-0"
                    style={{ color: "var(--chakra)" }}
                  >
                    {s.num}
                  </div>
                  <div>
                    <div className="text-xl font-normal mb-1">{s.title}</div>
                    <p className="text-white/55 font-light leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily brief mockup */}
          <div className="card p-8 md:p-10 glow-soft">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <span className="chakra-dot" />
                <span className="eyebrow">Today · Day 23</span>
              </div>
              <span className="text-xs text-white/45 font-light">Late luteal</span>
            </div>

            <h3 className="display text-3xl leading-snug mb-5">
              A softer pace will feel right today.
            </h3>

            <p className="text-white/60 leading-relaxed font-light text-[15px]">
              Energy sits a little lower and sensitivity a little higher. A calmer
              evening, a grounded breakfast, and a lighter workload will meet you gently.
            </p>

            <div className="mt-10 pt-8 border-t border-white/8 grid grid-cols-3 gap-5">
              {[
                { label: "Energy", value: "Moderate" },
                { label: "Focus",  value: "Gentle" },
                { label: "Social", value: "Quiet" },
              ].map((m, i) => (
                <div key={i}>
                  <div className="h-px w-full mb-3"
                       style={{ background: "var(--chakra)", opacity: 0.55 }} />
                  <div className="eyebrow">{m.label}</div>
                  <div className="text-sm text-white/85 mt-1.5 font-light">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Heart — mission & compassion                                               */
/* -------------------------------------------------------------------------- */

function HeartSection() {
  return (
    <section
      id="heart"
      className="section py-40 px-6"
      style={{ ...chakraVar("#6fd6a7"), ...neighborVars("#f4cf5c", "#5ec1ef") }}
    >
      <SectionBackdrop prev="#f4cf5c" next="#5ec1ef" />
      <div className="max-w-4xl mx-auto text-center">

        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="chakra-dot" />
          <span className="eyebrow">IV. Heart · Compassion</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
          Women are not inconsistent.
          <br />
          <span className="display accent-text italic">They are cyclical.</span>
        </h2>

        <p className="mt-10 text-lg text-white/70 leading-relaxed max-w-2xl mx-auto font-light">
          We believe women shouldn&apos;t have to work against their biology. Sync helps
          you understand your cycle, support your body, and bring the people around you
          into that understanding — softly, on your terms.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Throat — cycle phases (expression, truth)                                  */
/* -------------------------------------------------------------------------- */

function ThroatSection() {
  const phases = [
    { name: "Menstrual",  days: "1–5",   mood: "Rest & reflect",  note: "The inward turn" },
    { name: "Follicular", days: "6–14",  mood: "Energy rising",    note: "A quiet unfolding" },
    { name: "Ovulatory",  days: "15–17", mood: "Peak expression", note: "Voice at its clearest" },
    { name: "Luteal",     days: "18–28", mood: "Wind down",        note: "Softening toward still" },
  ];

  return (
    <section
      id="throat"
      className="section py-40 px-6"
      style={{ ...chakraVar("#5ec1ef"), ...neighborVars("#6fd6a7", "#8c82ff") }}
    >
      <SectionBackdrop prev="#6fd6a7" next="#8c82ff" />
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <span className="chakra-dot" />
          <span className="eyebrow">V. Throat · Expression</span>
        </div>

        <div className="grid md:grid-cols-[1fr_auto] gap-10 mb-16 items-end">
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
            Four phases.{" "}
            <span className="display accent-text italic">Infinite flow.</span>
          </h2>
          <p className="text-white/60 max-w-md font-light leading-relaxed">
            Your cycle isn&apos;t a period — it&apos;s a month-long journey through
            distinct inner seasons, each with its own voice.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {phases.map((p, i) => (
            <div key={i} className="card p-7 relative overflow-hidden">
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30"
                style={{ background: "var(--chakra)" }}
              />
              <div className="display text-5xl accent-text mb-6">0{i + 1}</div>
              <div className="text-xl font-normal mb-1">{p.name}</div>
              <div className="text-xs text-white/45 tracking-[0.2em] uppercase mb-4">
                Days {p.days}
              </div>
              <div className="text-white/75 text-sm font-light">{p.mood}</div>
              <div className="text-white/40 text-xs mt-1 italic display">
                {p.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Third Eye — the seven centers mapped                                       */
/* -------------------------------------------------------------------------- */

function ThirdEyeSection() {
  return (
    <section
      id="third-eye"
      className="section py-40 px-6"
      style={{ ...chakraVar("#8c82ff"), ...neighborVars("#5ec1ef", "#c98cea") }}
    >
      <SectionBackdrop prev="#5ec1ef" next="#c98cea" />
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <span className="chakra-dot" />
          <span className="eyebrow">VI. Third Eye · Intuition</span>
        </div>

        <div className="grid md:grid-cols-[1fr_auto] gap-10 mb-20 items-end">
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
            Seven centers.{" "}
            <span className="display accent-text italic">One flow.</span>
          </h2>
          <p className="text-white/60 max-w-md font-light leading-relaxed">
            Sync reads the whole of you — not just the cycle. Each center carries a
            frequency; together they form your daily weather.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-7 gap-6 md:gap-4">
          {/* horizontal spine on desktop */}
          <div
            className="hidden md:block absolute left-0 right-0 top-[28px] h-px"
            style={{
              background:
                "linear-gradient(90deg, #ff5a7a, #ff9a5a, #f4cf5c, #6fd6a7, #5ec1ef, #8c82ff, #c98cea)",
              opacity: 0.5,
            }}
          />

          {CHAKRAS.map((c, i) => (
            <div key={c.id} className="flex md:flex-col items-center md:items-start gap-4 md:gap-5 relative">
              <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full blur-md opacity-60 animate-breathe"
                  style={{
                    background: c.color,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
                <span
                  className="relative w-10 h-10 rounded-full"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85), ${c.color} 55%, ${c.color}cc 100%)`,
                    boxShadow: `0 0 18px ${c.color}80`,
                  }}
                />
              </div>
              <div>
                <div className="text-[11px] tracking-[0.28em] uppercase text-white/45">
                  {c.name}
                </div>
                <div className="text-base font-normal mt-1">{c.keyword}</div>
                <div className="text-xs display italic text-white/45 mt-1">
                  {c.sanskrit}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Crown — mission statement + CTA                                            */
/* -------------------------------------------------------------------------- */

function CrownSection() {
  return (
    <section
      id="crown"
      className="section py-40 px-6"
      style={{ ...chakraVar("#c98cea"), ...neighborVars("#8c82ff", null) }}
    >
      <SectionBackdrop prev="#8c82ff" />
      <div className="max-w-3xl mx-auto text-center relative">

        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="chakra-dot" />
          <span className="eyebrow">VII. Crown · Arrival</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
          Come home to{" "}
          <span className="display accent-text italic">yourself</span>.
        </h2>

        <p className="mt-8 text-lg text-white/70 leading-relaxed font-light">
          Be among the first to experience cycle-synced, energy-aligned living.
          A quiet practice, delivered daily.
        </p>

        <form className="mt-12 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@email"
            className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/35 text-sm focus:outline-none focus:border-white/30 transition-colors backdrop-blur-sm"
          />
          <button type="submit" className="btn btn-primary whitespace-nowrap">
            Join the waitlist
          </button>
        </form>

        <p className="mt-6 text-xs text-white/35 font-light tracking-wide">
          No spam. Only the gentlest updates.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                     */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/5 relative">
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #ff5a7a, #ff9a5a, #f4cf5c, #6fd6a7, #5ec1ef, #8c82ff, #c98cea, transparent)",
          opacity: 0.4,
        }}
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <SwmLogo className="w-14 h-14 text-white/80" />
            <span className="sr-only">Sync</span>
          </div>
          <p className="text-white/50 max-w-sm text-sm font-light leading-relaxed">
            An AI-powered cycle sync platform, tuned to the rhythms of your body and
            the flow of your energy.
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Product</h4>
          <ul className="space-y-2.5 text-white/55 text-sm font-light">
            <li><a href="#sacral" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#solar"  className="hover:text-white transition-colors">How it works</a></li>
            <li><a href="#"       className="hover:text-white transition-colors">Pricing</a></li>
            <li><a href="#"       className="hover:text-white transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Company</h4>
          <ul className="space-y-2.5 text-white/55 text-sm font-light">
            <li><a href="#heart" className="hover:text-white transition-colors">Mission</a></li>
            <li><a href="#"      className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#"      className="hover:text-white transition-colors">Privacy</a></li>
            <li><a href="#"      className="hover:text-white transition-colors">Terms</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 flex items-center justify-between text-white/35 text-xs font-light">
        <span>© 2026 Sync</span>
        <span className="display italic">made with care</span>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <>
      <Navigation />
      <ChakraNav />
      <main>
        <HeroSection />
        <SacralSection />
        <SolarSection />
        <HeartSection />
        <ThroatSection />
        <ThirdEyeSection />
        <CrownSection />
      </main>
      <Footer />
    </>
  );
}
