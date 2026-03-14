import { useEffect, useRef, useState } from "react";

export default function Footer() {
  const ref = useRef(null);
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      setEnviado(true);
      setEmail("");
      setTimeout(() => setEnviado(false), 4000);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => {
                el.classList.remove("opacity-0");
                el.classList.add("animate-fade-up");
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const links = {
    Loja: ["Colares", "Anéis", "Brincos", "Pulseiras", "Novidades"],
    Ajuda: ["Tamanhos & Medidas", "Trocas e Devoluções", "Prazo de Entrega", "FAQ"],
    Empresa: ["Sobre Nós", "Blog", "Trabalhe Conosco", "Imprensa"],
  };

  const socials = [
    { label: "Instagram", icon: "◈" },
    { label: "TikTok", icon: "♪" },
    { label: "Pinterest", icon: "◉" },
    { label: "WhatsApp", icon: "✆" },
  ];

  return (
    <footer id="contato" ref={ref} className="relative overflow-hidden">
      {/* CTA Banner */}
      <div
        className="py-20 relative"
        style={{ background: "linear-gradient(135deg, #fff0f3 0%, #fef9c3 100%)" }}
      >
        <div className="absolute top-0 left-0 right-0 h-px gold-divider" />
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          <div className="reveal opacity-0 flex items-center gap-3">
            <div className="gold-divider w-8" />
            <span className="font-body text-xs tracking-[0.2em] text-[#d4a017] uppercase font-medium">
              Newsletter
            </span>
            <div className="gold-divider w-8" />
          </div>
          <h2 className="reveal opacity-0 font-display text-3xl md:text-4xl font-light text-[#2a1a1f]">
            Receba novidades e{" "}
            <em className="not-italic font-semibold gold-text">ofertas exclusivas</em>
          </h2>
          <p className="reveal opacity-0 font-body text-sm text-[#7a5c65] max-w-sm">
            Cadastre-se e seja a primeira a saber sobre lançamentos, promoções e
            dicas de estilo.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="reveal opacity-0 flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="flex-1 px-5 py-3.5 rounded-full border border-rose-200 font-body text-sm text-[#2a1a1f] placeholder:text-[#c4a0a8] focus:outline-none focus:border-[#ff91aa] bg-white/80"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              {enviado ? "✓ Inscrito!" : "Inscrever"}
            </button>
          </form>
        </div>
      </div>

      {/* Footer main */}
      <div className="bg-[#2a1a1f] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div className="reveal opacity-0 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center">
                  <span className="text-white font-display font-bold text-sm">M</span>
                </div>
                <span className="font-display text-2xl text-white">
                  Mel <span className="gold-text">Essence</span>
                </span>
              </div>
              <p className="reveal opacity-0 font-body text-sm text-white/50 leading-relaxed max-w-xs">
                Semi joias banhadas a ouro que celebram sua beleza única.
                Elegância para o dia a dia.
              </p>
              {/* Socials */}
              <div className="reveal opacity-0 flex gap-3">
                {socials.map((s) => (
                  <button
                    key={s.label}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:border-[#d4a017] hover:text-[#f5c842] transition-colors text-sm"
                  >
                    {s.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(links).map(([titulo, itens]) => (
              <div key={titulo} className="flex flex-col gap-4">
                <h4 className="reveal opacity-0 font-body text-xs tracking-[0.15em] text-[#d4a017] uppercase font-semibold">
                  {titulo}
                </h4>
                <ul className="reveal opacity-0 flex flex-col gap-2.5">
                  {itens.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="font-body text-sm text-white/40 hover:text-white/80 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="gold-divider opacity-20 mb-8" />

          {/* Bottom */}
          <div className="reveal opacity-0 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-white/30">
              © 2025 Mel Essence. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              {["Privacidade", "Termos", "Cookies"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-body text-xs text-white/30 hover:text-white/60 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
