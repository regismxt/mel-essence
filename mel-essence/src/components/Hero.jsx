import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => {
                el.classList.remove("opacity-0");
                el.classList.add("animate-fade-up");
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fff0f3 0%, #fdf2f5 45%, #fef9c3 100%)" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-[-80px] right-[-80px] w-[420px] h-[420px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff91aa 0%, #ffc1d1 100%)" }}
      />
      <div
        className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #f5c842 0%, #d4a017 100%)" }}
      />

      {/* Decorative dots pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#ff5580 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text content */}
        <div className="flex flex-col gap-7">
          <div className="reveal opacity-0 flex items-center gap-3">
            <div className="gold-divider w-12" />
            <span className="font-body text-xs tracking-[0.2em] text-[#d4a017] uppercase font-medium">
              Semi Joias Premium
            </span>
          </div>

          <h1 className="reveal opacity-0 font-display text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-[#2a1a1f]">
            Elegância que{" "}
            <em className="font-semibold not-italic">
              <span className="gold-text">brilha</span>
            </em>{" "}
            em você
          </h1>

          <p className="reveal opacity-0 font-body text-base md:text-lg text-[#7a5c65] leading-relaxed max-w-md">
            Semi joias artesanais banhadas a ouro, criadas para realçar a sua
            beleza única. Cada peça conta uma história de sofisticação e
            delicadeza.
          </p>

          <div className="reveal opacity-0 flex flex-wrap items-center gap-4">
            <a href="#produtos" className="btn-primary">
              Ver coleção
            </a>
            <a href="#sobre" className="btn-outline">
              Nossa história
            </a>
          </div>

          {/* Stats */}
          <div className="reveal opacity-0 flex gap-10 pt-4 border-t border-rose-200">
            {[
              { value: "500+", label: "Peças únicas" },
              { value: "2k+", label: "Clientes felizes" },
              { value: "5★", label: "Avaliação" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-3xl font-semibold gold-text">
                  {stat.value}
                </span>
                <span className="font-body text-xs text-[#7a5c65] tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Image area */}
        <div className="reveal opacity-0 relative flex justify-center items-center">
          {/* Outer ring decoration */}
          <div className="absolute w-[380px] h-[380px] md:w-[460px] md:h-[460px] rounded-full border border-dashed border-[#f5c842]/50 animate-[spin_30s_linear_infinite]" />
          <div className="absolute w-[310px] h-[310px] md:w-[380px] md:h-[380px] rounded-full border border-[#ff91aa]/30" />

          {/* Main image container */}
          <div
            className="relative w-[260px] h-[320px] md:w-[320px] md:h-[400px] rounded-[2rem] overflow-hidden shadow-2xl animate-float"
            style={{
              boxShadow: "0 30px 80px rgba(255, 85, 128, 0.25), 0 10px 30px rgba(212, 160, 23, 0.15)",
            }}
          >
            <img
              src="/assets/hero.png"
              alt="Mel Essence Semi Joias"
              className="w-full h-full object-cover"
            />
            {/* overlay shimmer */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1a1f]/20 to-transparent" />
          </div>

          {/* Floating badge */}
          <div
            className="absolute bottom-8 -left-4 md:-left-10 bg-white rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3"
            style={{ boxShadow: "0 8px 32px rgba(255, 85, 128, 0.18)" }}
          >
            <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center text-white text-sm">
              ✦
            </div>
            <div>
              <p className="font-body text-xs font-semibold text-[#2a1a1f]">Novo lançamento</p>
              <p className="font-body text-xs text-[#7a5c65]">Coleção Primavera</p>
            </div>
          </div>

          {/* Floating tag */}
          <div
            className="absolute top-8 -right-2 md:-right-6 bg-white rounded-2xl px-4 py-3 shadow-lg"
            style={{ boxShadow: "0 8px 32px rgba(212, 160, 23, 0.18)" }}
          >
            <p className="font-display text-lg font-semibold gold-text">100% banhado</p>
            <p className="font-body text-xs text-[#7a5c65]">a ouro 18k</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-body text-[10px] tracking-[0.2em] text-[#7a5c65] uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#ff91aa] to-transparent" />
      </div>
    </section>
  );
}
