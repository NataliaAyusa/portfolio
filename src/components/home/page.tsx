import { Download, ExternalLink, Laptop, Sparkles, Code2 } from 'lucide-react'
import heroImg from '../../assets/hero.jpg'

const CV_PATH = `/Natalia Ayusa Gramajo - CV dev.pdf`
const CV_HREF = encodeURI(CV_PATH)

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

function GitHubLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function LinkedInLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.67H5.67V18.33H8.34V10.67ZM7 6.5A1.58 1.58 0 1 0 7.01 9.66A1.58 1.58 0 0 0 7 6.5ZM18.33 13.79C18.33 11.49 16.95 10.42 15.17 10.42C13.86 10.42 13.23 11.14 12.91 11.64V10.67H10.25C10.28 11.27 10.25 18.33 10.25 18.33H12.91V14.05C12.91 13.82 12.93 13.59 13 13.43C13.18 12.98 13.6 12.52 14.31 12.52C15.22 12.52 15.67 13.21 15.67 14.22V18.33H18.33V13.79Z" />
    </svg>
  )
}

function Plumbob({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 32"
      aria-hidden="true"
      className={cn(
        'animate-plumbob text-primary drop-shadow-[0_0_16px_rgba(163,113,247,0.9)]',
        className,
      )}
    >
      <polygon points="10,0 20,13 10,32 0,13" fill="currentColor" />
      <polygon points="10,0 20,13 10,15" fill="white" opacity="0.35" />
      <polygon points="0,13 10,15 10,32" fill="black" opacity="0.2" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="flex min-h-svh scroll-mt-24 flex-col items-center justify-center px-4 pb-14 pt-24"
    >
      <style>{`
        @keyframes hero-rise {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes thought-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes icon-bob {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-4px) scale(1.1); }
        }
        @keyframes plumbob-dance {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-5px) scale(1.06); }
        }
        @keyframes card-glow {
          0%, 100% {
            box-shadow: 0 0 45px rgba(163, 113, 247, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          }
          50% {
            box-shadow: 0 0 65px rgba(163, 113, 247, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.14);
          }
        }
        .animate-hero-rise {
          animation: hero-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-thought {
          animation: thought-float 3.6s ease-in-out infinite;
        }
        .animate-icon-1 {
          animation: icon-bob 2.4s ease-in-out infinite;
        }
        .animate-icon-2 {
          animation: icon-bob 2.4s ease-in-out 0.35s infinite;
        }
        .animate-icon-3 {
          animation: icon-bob 2.4s ease-in-out 0.7s infinite;
        }
        .animate-plumbob {
          animation: plumbob-dance 2.8s ease-in-out infinite;
        }
        .animate-card-glow {
          animation: card-glow 4.5s ease-in-out infinite;
        }
      `}</style>

      <div className="animate-hero-rise flex w-full max-w-sm flex-col items-center">
        {/* BURBUJA DE PENSAMIENTO ANIMADA */}
        <div className="animate-thought relative flex flex-col items-center">
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-primary/45 bg-[#171326]/95 px-5 py-3 shadow-[0_0_28px_rgba(163,113,247,0.28)] backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="animate-icon-1 flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Code2 className="size-4" aria-hidden="true" />
              </span>
              <span className="animate-icon-2 flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Laptop className="size-4" aria-hidden="true" />
              </span>
              <span className="animate-icon-3 flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
            </div>
            <p className="text-center text-xs font-medium text-foreground/80">
              “A ver por qué falló esto...”
            </p>
          </div>

          <span
            className="animate-icon-2 mt-2 size-3.5 rounded-full border border-primary/45 bg-[#171326]"
            aria-hidden="true"
          />
          <span
            className="animate-icon-1 mt-1 size-2 rounded-full border border-primary/45 bg-[#171326]"
            aria-hidden="true"
          />
        </div>

        {/* TARJETA DE PRESENTACIÓN */}
        <article className="animate-card-glow group mt-3 flex min-h-[34rem] w-full flex-col justify-between rounded-3xl border border-primary/55 bg-gradient-to-b from-[#1c1630] via-[#151124] to-[#110e1c] p-6 backdrop-blur-md transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/85">
          {/* FOTO PROTAGONISTA + ETIQUETA VERTICAL */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <div className="relative">
              <Plumbob className="mx-auto mb-1.5 h-8 w-5" />
              <div className="relative rounded-full bg-gradient-to-tr from-primary via-purple-400 to-primary p-1 shadow-[0_0_32px_rgba(163,113,247,0.6)] transition-transform duration-300 group-hover:scale-105">
                <img
                  src={heroImg}
                  alt="Retrato de Natalia"
                  className="size-32 rounded-full border-4 border-[#151124] object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-primary/45 bg-primary/15 px-2.5 py-3 shadow-[0_0_18px_rgba(163,113,247,0.18)] transition-transform duration-300 group-hover:-translate-y-0.5">
              <Sparkles className="size-4 animate-pulse text-primary" aria-hidden="true" />
              <span className="font-heading text-xs font-bold tracking-[0.28em] text-primary [writing-mode:vertical-rl]">
                DEV &amp; QA
              </span>
            </div>
          </div>

          {/* IDENTIDAD: NOMBRE PROPORCIONADO + TECNICATURA */}
          <div className="mt-5 text-center">
            <h1 className="text-balance font-heading text-2xl font-bold tracking-tight text-foreground">
              Natalia Ayusa Gramajo
            </h1>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary/90">
              Técnica en Desarrollo y Calidad de Software
            </p>
          </div>

          {/* BLOQUE CENTRAL */}
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-primary/30 bg-white/[0.04] p-3.5 transition-colors duration-300 group-hover:border-primary/50 group-hover:bg-white/[0.06]">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_14px_rgba(163,113,247,0.5)]">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-heading text-sm font-semibold text-foreground">
                  En código y pruebas
                </p>
                <span className="rounded-md bg-primary/20 px-2 py-0.5 text-[11px] font-bold text-primary">
                  FULL-STACK
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Armando interfaces, conectando endpoints y revisando que no se rompa nada.
              </p>
            </div>
          </div>

          {/* DESCARGAR CV + BOTONES SOLO CON LOGO */}
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex gap-2">
              <a
                href={CV_HREF}
                download="Natalia Ayusa Gramajo - CV dev.pdf"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-bold text-primary-foreground shadow-[0_4px_20px_rgba(163,113,247,0.4)] transition-all duration-200 hover:scale-[1.02] hover:bg-primary/90 hover:shadow-[0_4px_28px_rgba(163,113,247,0.65)] active:scale-[0.99]"
              >
                <Download className="size-4" aria-hidden="true" />
                Descargar CV
              </a>

              <a
                href={CV_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver CV en una pestaña nueva"
                title="Ver CV"
                className="flex items-center justify-center rounded-full border border-primary/45 bg-primary/15 px-4 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:border-primary/75 hover:bg-primary/25"
              >
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com/NataliaAyusa"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex size-11 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/70 hover:bg-primary/25"
              >
                <GitHubLogo className="size-5" />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="flex size-11 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/70 hover:bg-primary/25"
              >
                <LinkedInLogo className="size-5" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}