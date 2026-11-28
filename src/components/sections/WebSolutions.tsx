import { ArrowDownRight, Check } from "lucide-react"
import type { ReactNode } from "react"
import { Cta } from "@/components/ui/Cta"
import { Reveal } from "@/components/ui/Reveal"
import type { Dict } from "@/lib/dict/es"
import type { CtaContext } from "@/types"

function Ideal({ label, items, dark }: { label: string; items: readonly string[]; dark?: boolean }) {
  return (
    <div className="mt-6">
      <p className={`t-label mb-3 ${dark ? "text-white/50" : "text-muted"}`}>{label}</p>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i} className={`flex items-start gap-2.5 text-[0.93rem] ${dark ? "text-white/80" : "text-ink/80"}`}>
            <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden strokeWidth={2.5} /> {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Mockups ilustrativos de cada tipo de web (no son capturas de proyectos reales). */
function Chrome({ children, url = "tunegocio.com" }: { children: ReactNode; url?: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_24px_50px_-28px_rgb(16_17_20/0.45)] transition-transform duration-500 ease-out group-hover/card:-translate-y-1">
      <div className="flex items-center gap-1.5 border-b border-ink/[0.07] bg-paper px-3 py-2">
        <span className="size-1.5 rounded-full bg-ink/15" /><span className="size-1.5 rounded-full bg-ink/15" /><span className="size-1.5 rounded-full bg-ink/15" />
        <span className="ml-2 rounded-full bg-white px-2.5 py-0.5 font-mono text-[0.55rem] text-muted ring-1 ring-ink/[0.06]">{url}</span>
      </div>
      {children}
    </div>
  )
}

function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[linear-gradient(150deg,#ffffff,#e9ecf4)] p-4 ring-1 ring-ink/[0.06] sm:p-5 ${className ?? ""}`}>
      <div className="absolute -right-12 -top-12 size-44 rounded-full bg-[radial-gradient(closest-side,rgb(49_95_232/0.22),transparent)]" />
      <div className="relative">{children}</div>
    </div>
  )
}

const bar = "rounded-full bg-ink/10"

function Wire({ kind }: { kind: "landing" | "institucional" | "pro" }) {
  if (kind === "landing")
    return (
      <Stage className="pb-8">
        <Chrome>
          <div className="relative bg-[linear-gradient(135deg,#2447bd,#315fe8_55%,#6485f2)] px-4 pb-5 pt-4">
            <div className="absolute inset-0 bg-[radial-gradient(18rem_8rem_at_85%_10%,rgb(255_255_255/0.25),transparent)]" />
            <div className="relative">
              <div className="h-2 w-12 rounded-full bg-white/40" />
              <div className="mt-3 h-3 w-4/5 rounded-full bg-white" />
              <div className="mt-1.5 h-3 w-3/5 rounded-full bg-white" />
              <div className="mt-2.5 h-1.5 w-2/3 rounded-full bg-white/50" />
              <div className="mt-3.5 inline-flex h-6 items-center rounded-full bg-white px-3 text-[0.55rem] font-semibold text-brand-ink">Consultar</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5 p-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg bg-paper p-2"><div className="size-3 rounded bg-brand/20" /><div className={`${bar} mt-2 h-1.5 w-4/5`} /><div className={`${bar} mt-1 h-1 w-3/5`} /></div>
            ))}
          </div>
        </Chrome>
        {/* Aviso flotante: una visita que se convierte en consulta */}
        <div className="float-slow absolute -bottom-1 right-2 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-lift ring-1 ring-ink/[0.06]">
          <span className="grid size-6 place-items-center rounded-full bg-brand text-white"><Check className="size-3.5" strokeWidth={3} /></span>
          <span className="space-y-1"><span className="block h-1.5 w-16 rounded-full bg-ink/70" /><span className="block h-1 w-10 rounded-full bg-ink/15" /></span>
        </div>
      </Stage>
    )
  if (kind === "institucional")
    return (
      <Stage>
        <Chrome>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-ink" /><span className={`${bar} h-1.5 w-10`} /></span>
            <span className="flex gap-2"><span className={`${bar} h-1.5 w-6`} /><span className={`${bar} h-1.5 w-6`} /><span className={`${bar} h-1.5 w-6`} /><span className="h-3 w-9 rounded-full bg-brand" /></span>
          </div>
          <div className="grid grid-cols-[1.05fr_1fr] gap-3 px-3 pb-3">
            <div className="pt-2">
              <div className="h-3 w-full rounded-full bg-ink/80" /><div className="mt-1.5 h-3 w-3/4 rounded-full bg-ink/80" />
              <div className={`${bar} mt-2.5 h-1.5 w-11/12`} /><div className={`${bar} mt-1 h-1.5 w-2/3`} />
              <div className="mt-3 flex gap-1.5"><span className="h-4 w-12 rounded-full bg-ink" /><span className="h-4 w-12 rounded-full ring-1 ring-ink/15" /></div>
            </div>
            <div className="relative h-[5.5rem] overflow-hidden rounded-lg bg-[linear-gradient(160deg,#c3d1fb,#6485f2_60%,#2447bd)]">
              <div className="absolute -bottom-6 -left-4 size-20 rounded-full bg-white/25" />
              <div className="absolute right-3 top-3 size-6 rounded-full bg-white/70" />
              <div className="absolute bottom-0 right-0 h-10 w-24 rounded-tl-[2rem] bg-[#191a1f]/80" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5 border-t border-ink/[0.06] bg-paper/60 p-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg bg-white p-2 ring-1 ring-ink/[0.05]"><div className="size-3 rounded-full bg-brand/25" /><div className={`${bar} mt-2 h-1.5 w-4/5`} /><div className={`${bar} mt-1 h-1 w-1/2`} /></div>
            ))}
          </div>
        </Chrome>
      </Stage>
    )
  return (
    <Stage className="p-5 sm:p-7">
      <Chrome url="tunegocio.com/catalogo">
        <div className="grid grid-cols-[0.3fr_1fr]">
          <div className="space-y-2 border-r border-ink/[0.06] bg-paper/70 p-3">
            <div className="h-2 w-4/5 rounded-full bg-brand" />
            {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`${bar} h-1.5 ${i % 2 ? "w-3/5" : "w-4/5"}`} />)}
          </div>
          <div className="p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-5 flex-1 items-center gap-1.5 rounded-full bg-paper px-2 ring-1 ring-ink/[0.06]"><span className="size-2 rounded-full ring-1 ring-ink/30" /><span className={`${bar} h-1 w-16`} /></div>
              <span className="h-5 w-10 rounded-full bg-brand/15" /><span className="h-5 w-10 rounded-full bg-ink/[0.06]" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["from-[#c3d1fb] to-[#6485f2]", "from-[#e9ecf4] to-[#a9bdf8]", "from-[#6485f2] to-[#2447bd]", "from-[#a9bdf8] to-[#315fe8]", "from-[#191a1f] to-[#4d515b]", "from-[#e9ecf4] to-[#c3d1fb]"].map((g) => (
                <div key={g} className="rounded-lg bg-white p-1.5 ring-1 ring-ink/[0.06]">
                  <div className={`h-9 rounded-md bg-gradient-to-br ${g}`} />
                  <div className={`${bar} mt-1.5 h-1.5 w-4/5`} /><div className="mt-1 h-1.5 w-1/3 rounded-full bg-brand/40" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Chrome>
      {/* Integraciones: el sitio conectado con otros servicios */}
      <div className="float-slow absolute -left-1 bottom-6 hidden items-center gap-2 rounded-xl bg-ink px-3 py-2 text-white shadow-lift sm:flex">
        <span className="grid size-6 place-items-center rounded-lg bg-white/10 font-mono text-[0.55rem]">API</span>
        <span className="space-y-1"><span className="block h-1.5 w-14 rounded-full bg-white/70" /><span className="block h-1 w-9 rounded-full bg-white/25" /></span>
        <span className="ml-1 size-1.5 rounded-full bg-[#6485f2] shadow-[0_0_0_3px_rgb(100_133_242/0.3)]" />
      </div>
      <div className="float-slow absolute -right-1 top-14 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-lift ring-1 ring-ink/[0.06] [animation-delay:-3s] sm:flex">
        <span className="grid size-6 place-items-center rounded-lg bg-brand/10 text-brand"><Check className="size-3.5" strokeWidth={3} /></span>
        <span className="space-y-1"><span className="block h-1.5 w-12 rounded-full bg-ink/70" /><span className="block h-1 w-8 rounded-full bg-ink/15" /></span>
      </div>
    </Stage>
  )
}

function Card({ n, title, tag, text, ideal, idealLabel, ctx, wa, cta, children, dark, className }: {
  idealLabel: string; n: string; title: string; tag: string; text: string; ideal: readonly string[]; ctx: CtaContext; wa: "landing" | "institucional" | "institucional-pro" | "a-medida"; cta: string; children: ReactNode; dark?: boolean; className?: string
}) {
  return (
    <article className={`group/card flex h-full flex-col rounded-[1.5rem] p-7 transition-[box-shadow,border-color] duration-500 sm:p-9 ${dark ? "on-dark bg-ink text-white" : "border border-line bg-white shadow-soft hover:border-brand/25 hover:shadow-[0_40px_70px_-45px_rgb(49_95_232/0.55)]"} ${className ?? ""}`}>
      <p className={`t-label flex items-center gap-2 ${dark ? "text-white/50" : "text-muted"}`}><span className="text-brand-ink">{n}</span> {title}</p>
      <h3 className="t-h3 mt-4">{tag}</h3>
      <p className={`mt-3 ${dark ? "text-white/65" : "text-muted"}`}>{text}</p>
      <div className="mt-6">{children}</div>
      <Ideal label={idealLabel} items={ideal} dark={dark} />
      <div className="mt-auto pt-8">
        <Cta ctx={ctx} whatsapp={wa} variant={dark ? "light" : "primary"}>{cta}</Cta>
      </div>
    </article>
  )
}

export function WebSolutions({ d }: { d: Dict }) {
  const w = d.web
  return (
    <section id="soluciones-web" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <p className="t-label mb-5 text-muted">{w.eyebrow}</p>
          <h2 className="t-h2 max-w-3xl">{w.title}</h2>
          <p className="t-lead mt-5 max-w-2xl">
            {w.lead}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Card idealLabel={w.ideal} n="01" title={w.landing.title} tag={w.landing.tag} wa="landing" cta={w.landing.cta}
              ctx={{ section: "soluciones-landing", service: "landing", product: "web" }}
              text={w.landing.text}
              ideal={w.landing.ideal}>
              <Wire kind="landing" />
            </Card>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-7">
            <Card idealLabel={w.ideal} n="02" title={w.institucional.title} tag={w.institucional.tag} wa="institucional" cta={w.institucional.cta}
              ctx={{ section: "soluciones-institucional", service: "institucional", product: "web" }}
              text={w.institucional.text}
              ideal={w.institucional.ideal}>
              <Wire kind="institucional" />
            </Card>
          </Reveal>

          {/* Institucional Pro: tratamiento destacado */}
          <Reveal delay={0.08} className="lg:col-span-12">
            <article className="group/card relative overflow-hidden rounded-[1.75rem] border border-brand/25 bg-white p-7 shadow-[0_40px_80px_-50px_rgb(49_95_232/0.6)] ring-4 ring-brand/[0.06] sm:p-10">
              <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(49_95_232/0.12),transparent)]" />
              <span className="t-label mb-5 inline-block rounded-full bg-brand px-3 py-1 text-white shadow-[var(--shadow-brand)] sm:absolute sm:right-6 sm:top-6 sm:z-10 sm:mb-0">{w.pro.badge}</span>
              <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
                <div>
                  <p className="t-label flex items-center gap-2 text-muted"><span className="text-brand-ink">03</span> {w.pro.title}</p>
                  <h3 className="t-h2 mt-4">{w.pro.tag}</h3>
                  <p className="mt-4 max-w-xl text-muted">
                    {w.pro.text}
                  </p>
                  <Ideal label={w.ideal} items={w.pro.ideal} />
                  <div className="mt-8"><Cta ctx={{ section: "soluciones-pro", service: "institucional-pro", product: "web" }} whatsapp="institucional-pro">{w.pro.cta}</Cta></div>
                </div>
                <div className="w-full lg:ml-auto"><Wire kind="pro" /></div>
              </div>
            </article>
          </Reveal>

          {/* Desarrollo a medida: puente hacia la sección siguiente */}
          <Reveal delay={0.1} className="lg:col-span-12">
            <a href="#desarrollo-a-medida" className="group on-dark flex flex-col justify-between gap-6 rounded-[1.5rem] bg-ink p-7 text-white sm:flex-row sm:items-center sm:p-9">
              <div>
                <p className="t-label text-white/50"><span className="text-brand">04</span> {w.bridge.title}</p>
                <h3 className="t-h3 mt-3">{w.bridge.tag}</h3>
                <p className="mt-2 max-w-xl text-white/65">{w.bridge.text}</p>
              </div>
              <span className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 font-medium text-ink transition-colors group-hover:bg-brand group-hover:text-white">
                {w.bridge.cta} <ArrowDownRight className="size-4" aria-hidden />
              </span>
            </a>
          </Reveal>
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <p className="max-w-xl text-[0.95rem] text-ink/80">{w.advice}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Cta ctx={{ section: "soluciones-web", service: "asesoramiento", type: "secondary" }} href="#contacto" variant="secondary" arrow={false}>{w.adviceCta}</Cta>
            <Cta ctx={{ section: "soluciones-web", product: "web", type: "link" }} whatsapp="web" variant="ghost">{w.adviceWa}</Cta>
          </div>
        </div>
      </div>
    </section>
  )
}
