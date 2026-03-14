import { useEffect, useRef, useState } from "react";

const produtos = [
  { id: 1, nome: "Colar Pétala", preco: "R$ 89,90", categoria: "Colares", img: "/assets/hero.png", tag: "Novo" },
  { id: 2, nome: "Anel Aurora", preco: "R$ 59,90", categoria: "Anéis", img: "/assets/hero.png", tag: "Top" },
  { id: 3, nome: "Brinco Estrela", preco: "R$ 49,90", categoria: "Brincos", img: "/assets/hero.png", tag: null },
  { id: 4, nome: "Pulseira Luna", preco: "R$ 79,90", categoria: "Pulseiras", img: "/assets/hero.png", tag: "Novo" },
  { id: 5, nome: "Colar Serenidade", preco: "R$ 99,90", categoria: "Colares", img: "/assets/hero.png", tag: null },
  { id: 6, nome: "Brinco Gota Dourada", preco: "R$ 55,90", categoria: "Brincos", img: "/assets/hero.png", tag: "Top" },
];

const categorias = ["Todos", "Colares", "Anéis", "Brincos", "Pulseiras"];

export default function Produtos() {
  const ref = useRef(null);
  const [ativo, setAtivo] = useState("Todos");
  const [wishlist, setWishlist] = useState([]);

  const filtrados =
    ativo === "Todos" ? produtos : produtos.filter((p) => p.categoria === ativo);

  const toggleWish = (id) =>
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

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

  return (
    <section
      id="produtos"
      ref={ref}
      className="py-28 relative"
      style={{ background: "linear-gradient(180deg, #fff0f3 0%, #fffbfc 100%)" }}
    >
      {/* Top decoration */}
      <div className="absolute top-0 left-0 right-0 h-px gold-divider" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-4 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="gold-divider w-8" />
            <span className="font-body text-xs tracking-[0.2em] text-[#d4a017] uppercase font-medium">
              Coleção
            </span>
            <div className="gold-divider w-8" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#2a1a1f]">
            Nossas <em className="not-italic font-semibold gold-text">Peças</em>
          </h2>
          <p className="font-body text-sm text-[#7a5c65] max-w-md">
            Cada semi joia é uma obra de arte pensada para realçar sua
            personalidade e estilo.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="reveal opacity-0 flex flex-wrap justify-center gap-3 mt-8 mb-12">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setAtivo(cat)}
              className={`font-body text-xs tracking-wide px-5 py-2.5 rounded-full border transition-all duration-300 ${
                ativo === cat
                  ? "bg-gradient-to-r from-[#ff5580] to-[#ff91aa] border-transparent text-white shadow-md"
                  : "border-rose-200 text-[#7a5c65] hover:border-rose-400 hover:text-[#ff5580] bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtrados.map((p, i) => (
            <div
              key={p.id}
              className={`reveal opacity-0 product-card bg-white rounded-3xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-2`}
              style={{
                animationDelay: `${i * 80}ms`,
                boxShadow: "0 4px 24px rgba(255, 85, 128, 0.08)",
              }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#fff0f3] to-[#fef9c3]">
                <img
                  src={p.img}
                  alt={p.nome}
                  className="product-img w-full h-full object-cover transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#2a1a1f]/0 group-hover:bg-[#2a1a1f]/10 transition-colors duration-300" />

                {/* Tag */}
                {p.tag && (
                  <span className="absolute top-4 left-4 font-body text-[10px] tracking-wide px-3 py-1 rounded-full bg-white/90 text-[#d4a017] font-semibold shadow-sm">
                    {p.tag}
                  </span>
                )}

                {/* Wishlist */}
                <button
                  onClick={() => toggleWish(p.id)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-110"
                >
                  <span
                    className={`text-base transition-colors ${
                      wishlist.includes(p.id) ? "text-[#ff5580]" : "text-[#c4a0a8]"
                    }`}
                  >
                    {wishlist.includes(p.id) ? "♥" : "♡"}
                  </span>
                </button>

                {/* Quick add */}
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full py-3 bg-gradient-to-r from-[#ff5580] to-[#ff91aa] text-white font-body text-xs tracking-widest uppercase font-medium">
                    Adicionar ao carrinho
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col gap-2">
                <span className="font-body text-[10px] tracking-widest text-[#d4a017] uppercase">
                  {p.categoria}
                </span>
                <h3 className="font-display text-xl font-medium text-[#2a1a1f]">{p.nome}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-body text-lg font-semibold text-[#ff5580]">{p.preco}</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-[#f5c842] text-xs">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ver mais */}
        <div className="reveal opacity-0 flex justify-center mt-14">
          <button className="btn-outline">Ver toda a coleção</button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px gold-divider" />
    </section>
  );
}
