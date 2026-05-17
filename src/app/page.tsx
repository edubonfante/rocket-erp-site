import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

const modules = [
  {
    icon: "📊",
    color: "bg-orange-500/10",
    title: "DRE Mensal",
    desc: "Demonstrativo estruturado para food service com CMV, CMO e resultado líquido automáticos.",
    chip: "automático",
  },
  {
    icon: "🥩",
    color: "bg-yellow-500/10",
    title: "CMV Semanal",
    desc: "Custo por categoria com alertas de variação e comparativo de períodos anteriores.",
    chip: "alertas",
  },
  {
    icon: "💳",
    color: "bg-blue-500/10",
    title: "Contas a Pagar",
    desc: "Gestão de fornecedores e vencimentos com integração bancária e conciliação automática.",
    chip: "OFX / Pix",
  },
  {
    icon: "🏦",
    color: "bg-green-500/10",
    title: "Conciliação Bancária",
    desc: "Importação de extratos OFX e conciliação automática com lançamentos do sistema.",
    chip: "automático",
  },
  {
    icon: "📱",
    color: "bg-pink-500/10",
    title: "Captura por Foto",
    desc: "Fotografe documentos pelo celular e o sistema reconhece e classifica via OCR automático.",
    chip: "OCR inteligente",
  },
  {
    icon: "📈",
    color: "bg-teal-500/10",
    title: "Dashboards & Relatórios",
    desc: "Painéis visuais por loja com fluxo de caixa, margem e indicadores em tempo real.",
    chip: "tempo real",
  },
];

const plans = [
  {
    name: "Essencial",
    price: "797",
    desc: "Para restaurantes que querem começar com o básico bem feito.",
    features: ["DRE mensal", "CMV por categoria", "1 CNPJ", "Suporte por e-mail"],
    featured: false,
  },
  {
    name: "Profissional",
    price: "1.497",
    desc: "Para grupos com múltiplas lojas e necessidade de controle avançado.",
    features: [
      "Tudo do Essencial",
      "Contas a pagar",
      "Conciliação bancária",
      "Captura por foto (OCR)",
      "Até 5 CNPJs",
      "Suporte prioritário",
    ],
    featured: true,
  },
  {
    name: "Consultoria",
    price: null,
    desc: "Para grupos que contratam a Rocket como consultoria financeira completa.",
    features: [
      "Tudo do Profissional",
      "CNPJs ilimitados",
      "Preenchimento do DRE pela equipe Rocket",
      "Reunião mensal de resultados",
      "Gestor dedicado",
    ],
    featured: false,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-dark font-dm">
      <Navbar />

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-6 animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-[12px] font-medium text-accent2 tracking-wide">Gestão financeira para restaurantes</span>
            </div>

            <h1 className="font-syne font-extrabold text-5xl md:text-[52px] leading-[1.05] tracking-[-2px] mb-5 animate-fade-up delay-100">
              O ERP que fala a{" "}
              <em className="not-italic text-accent">língua</em>{" "}
              do seu restaurante
            </h1>

            <p className="text-[16px] leading-relaxed text-muted mb-8 max-w-md animate-fade-up delay-200">
              DRE mensal, CMV semanal, conciliação bancária e relatórios em um único sistema. Feito por quem entende de food service.
            </p>

            <div className="flex gap-3 flex-wrap animate-fade-up delay-300">
              <a
                href="#como-funciona"
                className="bg-accent hover:bg-accent2 text-white font-medium text-[15px] px-7 py-3.5 rounded-lg transition-colors"
              >
                Ver demonstração
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 text-cream hover:bg-white/5 text-[15px] px-6 py-3.5 rounded-lg transition-all"
              >
                Falar com consultor
              </a>
            </div>
          </div>

          {/* Video placeholder */}
          <div id="como-funciona" className="relative bg-dark3 rounded-2xl border border-white/[0.07] overflow-hidden aspect-video flex items-center justify-center animate-fade-up delay-400">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 3px,white 3px,white 4px)" }} />
            <div className="absolute top-3 left-3 bg-dark/80 border border-white/10 rounded-md px-3 py-1.5 text-[11px] text-muted">
              Demo · Rocket ERP
            </div>
            <div className="flex flex-col items-center gap-4 relative z-10">
              <button className="w-16 h-16 rounded-full bg-accent flex items-center justify-center hover:bg-accent2 transition-colors">
                <svg width="22" height="22" fill="white" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <span className="text-[13px] text-muted">Em breve — demo do sistema</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="border-y border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4">
          {[
            { num: "400+", label: "Clientes ativos" },
            { num: "R$ 90M+", label: "Faturamento gerenciado" },
            { num: "12+", label: "Restaurantes ativos" },
            { num: "100%", label: "Foco em food service" },
          ].map((s, i) => (
            <div key={i} className={`px-6 ${i < 3 ? "border-r border-white/[0.07]" : ""}`}>
              <div className="font-syne font-extrabold text-[28px] md:text-[32px] tracking-[-1px] leading-none text-cream">
                {s.num.includes("R$") ? (
                  <>{s.num.replace("R$ ", "")}<span className="text-accent"> R$</span></>
                ) : (
                  <>{s.num.replace("+", "")}<span className="text-accent">{s.num.includes("+") ? "+" : "%"}</span></>
                )}
              </div>
              <div className="text-[12px] text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MÓDULOS */}
      <section id="modulos" className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <div className="text-[11px] font-medium tracking-[0.1em] text-accent uppercase mb-3">módulos do sistema</div>
          <h2 className="font-syne font-bold text-[34px] tracking-[-1px] leading-tight text-cream">
            Tudo que seu restaurante precisa{" "}
            <span className="text-muted font-normal">— em um lugar só</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-[1px] bg-white/[0.07] rounded-2xl overflow-hidden border border-white/[0.07]">
          {modules.map((m, i) => (
            <div key={i} className="bg-dark2 hover:bg-dark3 p-7 transition-colors">
              <div className={`w-10 h-10 rounded-xl ${m.color} flex items-center justify-center text-lg mb-4`}>
                {m.icon}
              </div>
              <h3 className="font-syne font-semibold text-[16px] text-cream mb-2">{m.title}</h3>
              <p className="text-[13px] text-muted leading-relaxed">{m.desc}</p>
              <span className="inline-block mt-3 text-[11px] text-accent2 border border-accent/20 rounded-full px-3 py-1">
                {m.chip}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="bg-dark2 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="text-[11px] font-medium tracking-[0.1em] text-accent uppercase mb-3">planos</div>
            <h2 className="font-syne font-bold text-[34px] tracking-[-1px] text-cream">Simples, sem surpresas</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {plans.map((p, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-7 ${
                  p.featured
                    ? "border-2 border-accent bg-gradient-to-br from-accent/5 to-dark"
                    : "border border-white/[0.07] bg-dark"
                }`}
              >
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-[11px] font-semibold font-syne tracking-wide px-4 py-1 rounded-full whitespace-nowrap">
                    mais contratado
                  </div>
                )}

                <div className="text-[13px] font-semibold text-muted uppercase tracking-widest mb-3 font-syne">{p.name}</div>

                {p.price ? (
                  <div className="font-syne font-extrabold text-[40px] tracking-[-2px] text-cream leading-none mb-3">
                    <sup className="text-[18px] align-top mt-2 inline-block">R$</sup>
                    {p.price}
                    <sub className="text-[14px] font-normal text-muted tracking-normal">/mês</sub>
                  </div>
                ) : (
                  <div className="font-syne font-bold text-[26px] tracking-[-1px] text-cream leading-none mb-3 mt-2">
                    sob consulta
                  </div>
                )}

                <p className="text-[13px] text-muted leading-relaxed mb-5">{p.desc}</p>
                <hr className="border-white/[0.07] mb-5" />

                <ul className="flex flex-col gap-2.5 mb-6">
                  {p.features.map((f, j) => (
                    <li key={j} className="text-[13px] text-muted flex items-start gap-2">
                      <span className="text-accent font-bold text-[12px] mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-3 rounded-lg text-[14px] font-medium text-center transition-all ${
                    p.featured
                      ? "bg-accent hover:bg-accent2 text-white"
                      : "border border-white/10 text-cream hover:bg-white/5"
                  }`}
                >
                  {p.price ? "Contratar agora" : "Falar com consultor"}
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-[12px] text-muted mt-6 flex items-center justify-center gap-2 flex-wrap">
            Pagamento via Pix, boleto ou cartão
            <span className="inline-flex items-center gap-1 bg-[#003d7a] text-[#ff8000] text-[11px] font-bold px-2 py-0.5 rounded">
              itaú
            </span>
            · Sem fidelidade
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image src="/logo.jpeg" alt="Rocket" width={28} height={28} className="rounded-full" />
            <span className="font-syne text-[13px] font-semibold text-muted">Rocket ERP · Rocket Consultoria</span>
          </div>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link href="/privacidade" className="text-[12px] text-muted hover:text-cream transition-colors">Política de Privacidade</Link>
            <Link href="/termos" className="text-[12px] text-muted hover:text-cream transition-colors">Termos de Uso</Link>
            <a href="mailto:contato@rocketconsultoria.com" className="text-[12px] text-muted hover:text-cream transition-colors">Suporte</a>
            <a href="https://rocketrocket-64c29.web.app/login" className="text-[12px] text-muted hover:text-cream transition-colors">Acessar sistema</a>
          </div>
          <span className="text-[12px] text-muted">rocketconsultoria.com © 2026</span>
        </div>
      </footer>
    </main>
  );
}
