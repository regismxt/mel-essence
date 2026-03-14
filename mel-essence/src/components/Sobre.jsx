import { useEffect, useRef } from "react";

export default function Sobre() {
  const ref = useRef(null);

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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const valores = [
    { icon: "✦", title: "Qualidade", desc: "Peças banhadas a ouro 18k com acabamento artesanal impecável." },
    { icon: "♡", title: "Cuidado", desc: "Cada detalhe pensado para durar e encantar por anos." },
    { icon: "◈", title: "Exclusividade", desc: "Designs únicos que não encontra em nenhum outro lugar." },
  ];

  return (
    <section id="sobre" ref={ref} className="py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #f5c842, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image collage */}
          <div className="reveal opacity-0 relative h-[480px] hidden lg:block">
            <div
              className="absolute top-0 left-0 w-56 h-72 rounded-3xl overflow-hidden shadow-xl"
              style={{ boxShadow: "0 20px 60px rgba(255, 85, 128, 0.2)" }}
            >
              <img src="/assets/hero.png" alt="Sobre Mel Essence" className="w-full h-full object-cover" />
            </div>
            <div
              className="absolute bottom-0 right-8 w-52 h-64 rounded-3xl overflow-hidden shadow-xl"
              style={{ boxShadow: "0 20px 60px rgba(212, 160, 23, 0.2)" }}
            >
              <img src="/assets/hero.png" alt="Mel Essence joias" className="w-full h-full object-cover" />
            </div>
            {/* Center badge */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center gap-1"
              style={{ boxShadow: "0 8px 40px rgba(255, 85, 128, 0.25)" }}
            >
              <span className="font-display text-3xl font-semibold gold-text">5+</span>
              <span className="font-body text-[10px] text-center text-[#7a5c65] leading-tight">
                anos de<br />amor
              </span>
            </div>
            {/* Decorative dots */}
            <div
              className="absolute -bottom-4 -left-4 w-24 h-24 opacity-20 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#d4a017 1.5px, transparent 1.5px)",
                backgroundSize: "12px 12px",
              }}
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-7">
            <div className="reveal opacity-0 flex items-center gap-3">
              <div className="gold-divider w-12" />
              <span className="font-body text-xs tracking-[0.2em] text-[#d4a017] uppercase font-medium">
                Nossa história
              </span>
            </div>

            <h2 className="reveal opacity-0 font-display text-4xl md:text-5xl font-light text-[#2a1a1f] leading-[1.15]">
              Nascida do amor por{" "}
              <em className="not-italic font-semibold gold-text">beleza genuína</em>
            </h2>

            <p className="reveal opacity-0 font-body text-[#7a5c65] leading-relaxed">
              A Mel Essence surgiu do desejo de tornar o luxo acessível. Criamos
              semi joias que combinam design contemporâneo com a tradição da
              ourivesaria, para que cada mulher possa se sentir especial no dia
              a dia.
            </p>

            <p className="reveal opacity-0 font-body text-[#7a5c65] leading-relaxed">
              Cada peça passa por um criterioso processo de seleção de materiais
              e acabamento artesanal, garantindo durabilidade e brilho
              incomparável.
            </p>

            {/* Valores */}
            <div className="reveal opacity-0 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              {valores.map((v) => (
                <div
                  key={v.title}
                  className="flex flex-col gap-2 p-5 rounded-2xl border border-rose-100 hover:border-rose-200 transition-colors"
                  style={{ background: "linear-gradient(135deg, #fff0f3 0%, #fdf9fc 100%)" }}
                >
                  <span className="gold-text text-xl font-display">{v.icon}</span>
                  <h3 className="font-body text-sm font-semibold text-[#2a1a1f]">{v.title}</h3>
                  <p className="font-body text-xs text-[#7a5c65] leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
