import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Code2,
  LayoutDashboard,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react";
import logo from "./assets/logo.svg";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Sites institucionais premium",
    description:
      "Páginas com alto impacto visual, estrutura profissional e foco em autoridade para sua marca.",
  },
  {
    icon: Rocket,
    title: "Landing pages de conversão",
    description:
      "Estratégia de layout, CTA e hierarquia visual para transformar visitas em contatos reais.",
  },
  {
    icon: Code2,
    title: "Sistemas web sob medida",
    description:
      "Painéis, áreas internas e soluções personalizadas para organizar processos do seu negócio.",
  },
  {
    icon: Palette,
    title: "Identidade visual digital",
    description:
      "Ajuste de apresentação, tipografia, paleta e experiência visual para parecer empresa grande.",
  },
  {
    icon: LayoutDashboard,
    title: "Páginas para serviços e portfólio",
    description:
      "Seções desenhadas para mostrar resultados, serviços, cases e diferenciais com mais clareza.",
  },
  {
    icon: ShieldCheck,
    title: "Suporte, melhorias e manutenção",
    description:
      "Atualizações, correções e evolução contínua para o projeto continuar bonito e funcional.",
  },
];

const processSteps = [
  {
    title: "Diagnóstico do projeto",
    description:
      "Entendimento do seu negócio, do seu público e do objetivo principal do site.",
  },
  {
    title: "Estratégia visual",
    description:
      "Definição de direção criativa, hierarquia, textos principais e estrutura das seções.",
  },
  {
    title: "Desenvolvimento completo",
    description:
      "Criação do layout final com foco em velocidade, responsividade e experiência premium.",
  },
  {
    title: "Entrega e evolução",
    description:
      "Publicação, refinamentos e suporte para deixar o projeto pronto para vender.",
  },
];

const stats = [
  { value: "+100%", label: "foco em apresentação profissional" },
  { value: "24h", label: "para iniciar ajustes prioritários" },
  { value: "100%", label: "layout responsivo para celular e desktop" },
  { value: "Alta", label: "percepção de valor para o seu negócio" },
];

const portfolio = [
  {
    title: "Landing page para captação de leads",
    tag: "Alta conversão",
    description:
      "Estrutura pensada para campanhas, WhatsApp, CTA forte e leitura rápida.",
  },
  {
    title: "Site institucional para empresa local",
    tag: "Autoridade",
    description:
      "Layout premium com foco em credibilidade, apresentação de serviços e prova social.",
  },
  {
    title: "Página de portfólio para prestador de serviço",
    tag: "Posicionamento",
    description:
      "Organização visual dos projetos para transmitir mais confiança e fechar mais clientes.",
  },
  {
    title: "Sistema web com dashboard administrativo",
    tag: "Produtividade",
    description:
      "Interface limpa para organizar processos, dados e rotinas internas do negócio.",
  },
];

const testimonials = [
  {
    name: "Carlos Henrique",
    role: "Empresa de serviços",
    text: "O site ficou com cara de empresa forte. Melhorou muito a forma como os clientes enxergam nosso trabalho.",
  },
  {
    name: "Mariana Souza",
    role: "Negócio local",
    text: "Agora quando envio o link, a apresentação passa muito mais credibilidade. Ficou elegante e profissional.",
  },
  {
    name: "Rafael Lima",
    role: "Prestador de serviços",
    text: "O visual mudou completamente. Ficou bonito no celular, rápido e com muito mais impacto para vender.",
  },
];

const plans = [
  {
    name: "Start",
    price: "Ideal para começar",
    description: "Para quem precisa apresentar a empresa com clareza e ter presença online profissional.",
    features: [
      "Página institucional completa",
      "Design premium e responsivo",
      "Botão de WhatsApp",
      "Seções de serviços e contato",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "Mais indicado",
    description: "Para quem quer um site com mais impacto visual, conversão e estrutura de venda.",
    features: [
      "Tudo do plano Start",
      "Portfólio com destaque visual",
      "Depoimentos e prova social",
      "Seção estratégica de CTA",
      "Mais refinamento de layout",
    ],
    highlight: true,
  },
  {
    name: "Custom",
    price: "Sob medida",
    description: "Para projetos que exigem mais páginas, sistema web ou funcionalidades específicas.",
    features: [
      "Layout personalizado",
      "Múltiplas páginas ou sistema",
      "Estrutura adaptada ao negócio",
      "Escalável para novas funções",
    ],
    highlight: false,
  },
];

const faqs = [
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. Todo o layout foi pensado para responder bem em celular, tablet e desktop, com leitura agradável e botões fáceis de usar.",
  },
  {
    question: "Posso trocar textos, imagens e cores depois?",
    answer:
      "Sim. O projeto pode ser ajustado depois com facilidade, tanto para refinar visual quanto para atualizar serviços, contatos e seções.",
  },
  {
    question: "Esse visual serve para vender serviços?",
    answer:
      "Sim. A proposta aqui é exatamente aumentar percepção de valor, credibilidade e conversão para negócios que dependem de apresentação profissional.",
  },
  {
    question: "Dá para publicar na internet depois?",
    answer:
      "Sim. A estrutura está pronta para subir em plataformas como Vercel ou Netlify, e também pode ser conectada a domínio próprio.",
  },
];

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-3">
      <img src={logo} alt="LH Aplicações e Soluções Web" className="h-12 w-auto max-w-[260px] object-contain" />
    </a>
  );
}

function SectionTitle({ badge, title, subtitle, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="section-badge">{badge}</span>
      <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-slate-600">{subtitle}</p>
    </div>
  );
}

function FAQItem({ item, open, onToggle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <button
        className="flex w-full items-center justify-between gap-4 text-left"
        onClick={onToggle}
      >
        <span className="text-lg font-bold text-slate-900">{item.question}</span>
        <ChevronDown
          className={`shrink-0 text-slate-500 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <p className="mt-4 leading-7 text-slate-600">{item.answer}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);

  const whatsappLink = useMemo(
    () =>
      "https://wa.me/55469910503835?text=Olá%2C%20vim%20pelo%20site%20da%20LH%20Aplicações%20e%20Soluções%20Web%20e%20quero%20um%20orçamento.",
    []
  );

  const navItems = [
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Projetos", href: "#projetos" },
    { label: "Planos", href: "#planos" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container-default flex h-20 items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:bg-blue-600"
            >
              <PhoneCall size={18} />
              Solicitar orçamento
            </a>
          </div>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
            aria-label="Abrir menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950 md:hidden">
            <div className="container-default flex flex-col gap-3 py-5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white"
              >
                <PhoneCall size={18} />
                Solicitar orçamento
              </a>
            </div>
          </div>
        )}
      </header>

      <section
        id="inicio"
        className="relative overflow-hidden bg-slate-950 pb-24 pt-32 text-white md:pb-32 md:pt-40"
      >
        <div className="absolute inset-0 bg-grid bg-[size:48px_48px] opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.22),_transparent_28%),radial-gradient(circle_at_left,_rgba(56,189,248,0.18),_transparent_30%),linear-gradient(180deg,rgba(2,6,23,0.2),rgba(2,6,23,1))]" />
        <div className="container-default relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
                <Sparkles size={16} />
                Versão nível agência para sua presença online
              </span>

              <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl xl:text-7xl">
                Um site com cara de empresa grande,
                <span className="title-gradient"> pensado para gerar confiança e fechar clientes.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                A LH Aplicações e Soluções Web desenvolve páginas modernas, elegantes e estratégicas
                para transformar a apresentação do seu negócio em um diferencial de vendas.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-8 py-4 font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:bg-blue-600"
                >
                  Solicitar orçamento
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#projetos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/10"
                >
                  Ver estrutura do site
                  <BarChart3 size={18} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
                {["Visual premium", "Responsivo", "Mais credibilidade", "CTA estratégico"].map(
                  (item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-blue-400" />
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="relative">
              <div className="glass-card overflow-hidden p-4 shadow-glow">
                <div className="rounded-[28px] border border-white/10 bg-slate-900 p-4">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>

                  <div className="overflow-hidden rounded-[24px] border border-white/10 bg-slate-950">
                    <div className="grid gap-6 p-6">
                      <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 via-slate-900 to-cyan-400/10 p-6">
                        <span className="text-sm font-semibold text-blue-300">Apresentação premium</span>
                        <h3 className="mt-3 text-2xl font-black text-white">
                          Estrutura visual de alto nível
                        </h3>
                        <p className="mt-3 leading-7 text-slate-300">
                          Layout pensado para valorizar seu negócio logo no primeiro impacto.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                          <span className="text-sm font-semibold text-blue-300">Serviços</span>
                          <p className="mt-3 text-lg font-bold text-white">
                            Mais clareza na oferta
                          </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                          <span className="text-sm font-semibold text-blue-300">Conversão</span>
                          <p className="mt-3 text-lg font-bold text-white">
                            CTA e WhatsApp estratégicos
                          </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:col-span-2">
                          <span className="text-sm font-semibold text-blue-300">Credibilidade</span>
                          <p className="mt-3 text-lg font-bold text-white">
                            Prova social, portfólio e visual mais forte para vender
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -left-4 rounded-2xl border border-blue-400/20 bg-slate-900/95 px-5 py-4 shadow-glow">
                <p className="text-sm text-slate-300">Projeto com foco em</p>
                <p className="mt-1 font-bold text-white">autoridade, percepção de valor e conversão</p>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/5 px-6 py-7 backdrop-blur"
              >
                <div className="text-3xl font-black text-white">{item.value}</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-default">
          <SectionTitle
            badge="Diferenciais"
            title="Um layout construído para parecer forte, atual e confiável."
            subtitle="A proposta não é só deixar bonito. É posicionar melhor sua empresa, melhorar a apresentação dos serviços e gerar mais segurança para quem chega até você."
            center
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: Sparkles,
                title: "Visual premium",
                text: "Design com atmosfera moderna, contraste forte e acabamento profissional.",
              },
              {
                icon: Zap,
                title: "Leitura rápida",
                text: "Hierarquia de informação para o visitante entender o valor do seu serviço em poucos segundos.",
              },
              {
                icon: BadgeCheck,
                title: "Mais confiança",
                text: "Seções que passam seriedade: cases, processo, depoimentos e chamadas estratégicas.",
              },
              {
                icon: MessageCircle,
                title: "Contato fácil",
                text: "Fluxo voltado para levar o visitante direto ao WhatsApp com intenção de orçamento.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-2xl bg-blue-500/10 p-4 text-blue-500">
                    <Icon size={30} />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-slate-900">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="servicos" className="py-24">
        <div className="container-default">
          <SectionTitle
            badge="Serviços"
            title="Estrutura completa para apresentar e valorizar seu negócio online."
            subtitle="O site foi pensado como uma vitrine digital de alto nível, com blocos prontos para vender melhor seus serviços."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-2xl bg-slate-950 p-4 text-blue-400 shadow-lg shadow-blue-500/10">
                    <Icon size={30} />
                  </div>
                  <h3 className="mt-6 text-2xl font-black tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="processo" className="bg-white py-24">
        <div className="container-default">
          <SectionTitle
            badge="Processo"
            title="Um fluxo claro do início até a entrega."
            subtitle="A organização do projeto também vende profissionalismo. Por isso o site mostra um processo simples, direto e confiável."
            center
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500 text-xl font-black text-white shadow-lg shadow-blue-500/25">
                  {index + 1}
                </div>
                <h3 className="text-xl font-black text-slate-900">{step.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" className="py-24">
        <div className="container-default">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              badge="Projetos"
              title="Blocos prontos para parecer portfólio de agência."
              subtitle="Mesmo sem usar imagens externas, esta versão já cria cards visuais fortes para apresentar trabalhos, soluções e resultados."
            />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blue-300 bg-white px-5 py-3 font-semibold text-slate-900 transition hover:border-blue-500 hover:text-blue-600"
            >
              Quero um projeto assim
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {portfolio.map((item, index) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-950">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.32),_transparent_25%),linear-gradient(135deg,rgba(2,6,23,1),rgba(15,23,42,1),rgba(30,41,59,1))]" />
                  <div className="absolute inset-0 bg-grid bg-[size:32px_32px] opacity-25" />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div className="inline-flex w-fit rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                      {item.tag}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4" />
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2" />
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2" />
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4" />
                    </div>
                  </div>
                </div>
                <div className="p-7">
                  <div className="text-sm font-semibold text-blue-600">Case {String(index + 1).padStart(2, "0")}</div>
                  <h3 className="mt-2 text-2xl font-black text-slate-900">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24 text-white">
        <div className="container-default grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="section-badge">Prova social</span>
            <h2 className="mt-5 text-3xl font-black tracking-tight md:text-5xl">
              Um visual forte ajuda a vender antes mesmo da conversa começar.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Quando o site passa confiança, o cliente percebe mais valor. Isso melhora o primeiro
              contato e ajuda o orçamento chegar com outra força.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur"
              >
                <div className="flex gap-1 text-blue-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-5 leading-8 text-slate-200">“{item.text}”</p>
                <div className="mt-6">
                  <h3 className="font-black text-white">{item.name}</h3>
                  <p className="text-sm text-slate-400">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="bg-white py-24">
        <div className="container-default">
          <SectionTitle
            badge="Planos"
            title="Uma seção pronta para orientar o cliente e aumentar conversão."
            subtitle="Você pode usar estes blocos como referência de apresentação, escopo ou proposta inicial para cada tipo de projeto."
            center
          />

          <div className="mt-14 grid gap-8 xl:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[28px] border p-8 shadow-sm ${
                  plan.highlight
                    ? "border-blue-500 bg-slate-950 text-white shadow-glow"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        plan.highlight ? "text-blue-300" : "text-blue-600"
                      }`}
                    >
                      {plan.name}
                    </div>
                    <h3 className="mt-2 text-3xl font-black">{plan.price}</h3>
                  </div>
                  {plan.highlight && (
                    <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                      destaque
                    </span>
                  )}
                </div>

                <p
                  className={`mt-5 leading-7 ${
                    plan.highlight ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-7 space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        className={plan.highlight ? "mt-0.5 text-blue-400" : "mt-0.5 text-blue-600"}
                      />
                      <span className={plan.highlight ? "text-slate-200" : "text-slate-700"}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold transition ${
                    plan.highlight
                      ? "bg-blue-500 text-white hover:bg-blue-600"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Solicitar orçamento
                  <ArrowRight size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24">
        <div className="container-default grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              badge="FAQ"
              title="Perguntas frequentes"
              subtitle="Uma área pronta para reduzir objeções e deixar o visitante mais seguro antes do contato."
            />
          </div>

          <div className="space-y-4">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                open={faqOpen === index}
                onToggle={() => setFaqOpen(faqOpen === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-default">
          <div className="overflow-hidden rounded-[36px] bg-slate-950 p-10 text-white shadow-glow md:p-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="section-badge">Chamada final</span>
                <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-tight md:text-5xl">
                  Se a ideia é passar mais profissionalismo e vender melhor, esse é o tipo de presença digital certa.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                  Fale agora pelo WhatsApp e use essa base como ponto de partida para o seu site,
                  landing page ou sistema web com visual de alto nível.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-8 py-4 font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:bg-blue-600"
                >
                  <MessageCircle size={20} />
                  Falar no WhatsApp
                </a>
                <a
                  href="#inicio"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Voltar ao topo
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="container-default flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <img src={logo} alt="LH Aplicações e Soluções Web" className="h-12 w-auto max-w-[260px] object-contain" />
            <p className="mt-4 max-w-xl text-slate-600">
              Estrutura visual premium para sites, landing pages e sistemas web com foco em
              apresentação profissional e geração de contatos.
            </p>
          </div>

          <div className="grid gap-2 text-sm text-slate-500">
            <span>LH Aplicações e Soluções Web</span>
            <span>WhatsApp: (46) 99105-03835</span>
            <span>© 2026 Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-white shadow-glow transition hover:scale-110 hover:bg-blue-600"
      >
        <MessageCircle size={30} />
      </a>
    </div>
  );
}
