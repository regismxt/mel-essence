import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [modo, setModo] = useState("login");
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fff0f3 0%, #fdf2f5 50%, #fef9c3 100%)" }}
    >
      <div
        className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff91aa, transparent)" }}
      />
      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-2 mb-10">
          <div className="w-9 h-9 rounded-full flex items-center justify-center shadow-md" style={{background: "linear-gradient(135deg, #d4a017, #f5c842)"}}>
            <span className="text-white font-bold">M</span>
          </div>
          <span className="text-3xl font-semibold text-[#2a1a1f]">
            Mel <span style={{color: "#d4a017"}}>Essence</span>
          </span>
        </Link>

        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl">
          <div className="flex rounded-2xl bg-[#fff0f3] p-1 mb-8">
            {["login", "cadastro"].map((t) => (
              <button key={t} onClick={() => setModo(t)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  modo === t ? "bg-white text-[#ff5580] shadow-sm" : "text-[#7a5c65]"
                }`}>
                {t === "login" ? "Entrar" : "Criar conta"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {modo === "cadastro" && (
              <input type="text" name="nome" value={form.nome} onChange={handleChange}
                placeholder="Nome completo" required
                className="w-full px-4 py-3.5 rounded-2xl border border-rose-100 text-sm focus:outline-none focus:border-[#ff91aa]" />
            )}
            <input type="email"