import { useEffect, useRef, useState } from "react";

const depoimentos = [
  {
    id: 1,
    nome: "Ana Paula",
    cidade: "São Paulo, SP",
    texto:
      "Comprei o colar Pétala para minha formatura e recebi elogios de todo mundo! A qualidade é incrível, parece ouro de verdade. Com certeza voltarei a comprar.",
    stars: 5,
    avatar: "A",
    color: "#ff91aa",
  },
  {
    id: 2,
    nome: "Juliana Melo",
    cidade: "Recife, PE",
    texto:
      "As semi joias da Mel Essence são de outro nível. Tenho várias peças e todas mantêm o brilho perfeito. O atendimento é maravilhoso e a entrega muito rápida.",
    stars: 5,
    avatar: "J",
    color: "#d4a017",
  },
  {
    id: 3,
    nome: "Carla Rodrigues",
    cidade: "Campina Grande, PB",
    texto:
      "Presenteei minha mãe com a pulseira Luna e ela amou! A embalagem é linda, o produto é lindo... tudo muito bem cuidado. Super recomendo!",
    stars: 5,
    avatar: "C",
    color: "#ff5580",
  },
  {
    id: 4,
    nome: "Fernanda Costa",
    cidade: "Fortaleza, CE",
    texto:
      "Finalmente encontrei uma marca de semi joias que realmente mantém a qualidade. Uso meu anel Aurora todos os dias há 6 meses e está impecável!",
    stars: 5,
    avatar: "F",
    color: "#b8860b",
  },
];

export default function Depoimentos() {
  const ref = useRef(null);
  const [atual, setAtual] = useState(0);

  const proximo = () => setAtual((p) => (p + 1) % depoimentos.length);
  const anterior = () => setAtual((p) => (p - 1 + depoimentos.length) % depoimentos.length);

  useEffect(() => {
    const timer = setInterval(proximo, 5000);
    return () => clearInterval(timer);
  }, []);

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
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const dep = depoimentos[atual];

  return (
    <section id="depoimentos" ref={ref} className="py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff5580, transparent)" }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="reveal opacity-0 text-center flex flex-col items-center gap-3 mb-16">
          <div className="flex items-center gap-3">
            <div className="gold-divider w-8" />
            <span className="font-body text-xs tracking-[0.2em] text-[#d4a017] uppercase font-medium">
              Depoimentos
            </span>
            <div className="gold-divider w-8" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#2a1a1f]">
            O que nossas{" "}
            <em className="not-italic font-semibold gold-text">clientes</em> dizem
          </h2>
        </div>

        {/* Carousel */}
        <div className="reveal opacity-0 relative">
          {/* Card */}
          <div
            key={dep.id}
            className="bg-gradient-to-br from-[#fff0f3] to-[#fffbfc] rounded-3xl p-10 md:p-14 relative overflow-hidden"
            style={{ boxShadow: "0 20px 60px rgba(255, 85, 128, 0.1)" }}
          >
            {/* Quote mark */}
            <span
              className="absolute top-6 left-8 font-display text-8xl leading-none select-none"
              style={{ color: dep.color, opacity: 0.15 }}
            >
              "
            </span>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(dep.stars)].map((_, i) => (
                <span key={i} className="text-[#f5c842] text-lg">★</span>
              ))}
            </div>

            {/* Text */}
            <p className="font-display text-xl md:text-2xl text-[#2a1a1f] leading-relaxed font-light italic relative z-10 mb-8">
              "{dep.texto}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-display text-lg font-semibold shadow-md"
                style={{ background: `linear-gradient(135deg, ${dep.color}, ${dep.color}88)` }}
              >
                {dep.avatar}
              </div>
              <div>
                <p className="font-body font-semibold text-[#2a1a1f] text-sm">{dep.nome}</p>
                <p className="font-body text-xs text-[#7a5c65]">{dep.cidade}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              onClick={anterior}
              className="w-10 h-10 rounded-full border border-rose-200 flex items-center justify-center text-[#7a5c65] hover:border-[#ff5580] hover:text-[#ff5580] transition-colors"
            >
              ←
            </button>

            <div className="flex gap-2">
              {depoimentos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setAtual(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === atual
                      ? "w-6 h-2 bg-gradient-to-r from-[#ff5580] to-[#ff91aa]"
                      : "w-2 h-2 bg-rose-200"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={proximo}
              className="w-10 h-10 rounded-full border border-rose-200 flex items-center justify-center text-[#7a5c65] hover:border-[#ff5580] hover:text-[#ff5580] transition-colors"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
