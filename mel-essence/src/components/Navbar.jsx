import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "#hero" },
    { label: "Sobre", href: "#sobre" },
    { label: "Produtos", href: "#produtos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center shadow-md">
            <span className="text-white font-display font-bold text-sm">M</span>
          </div>
          <span className="font-display text-2xl font-semibold tracking-wide text-[#2a1a1f]">
            Mel <span className="gold-text">Essence</span>
          </span>
        </a>

        {/* Links desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-body text-sm text-[#7a5c65] hover:text-[#ff5580] transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Ações */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/login"
            className="font-body text-sm text-[#7a5c65] hover:text-[#ff5580] transition-colors tracking-wide"
          >
            Entrar
          </Link>
          <Link to="/login" className="btn-primary text-sm py-2 px-5">
            Criar conta
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#ff5580] transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#ff5580] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#ff5580] transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-white/95 backdrop-blur-md transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 border-t border-rose-100" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="block font-body text-sm text-[#7a5c65] hover:text-[#ff5580] transition-colors py-1"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2 border-t border-rose-100 flex gap-3">
            <Link to="/login" className="btn-outline text-xs py-2 px-4">
              Entrar
            </Link>
            <Link to="/login" className="btn-primary text-xs py-2 px-4">
              Criar conta
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
