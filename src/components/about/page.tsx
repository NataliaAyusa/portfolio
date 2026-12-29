import { Brain, Coffee, Database, Hand, Moon } from 'lucide-react'

function HexagonBadge({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <polygon
          points="50,4 93,27 93,73 50,96 7,73 7,27"
          fill="rgba(163, 113, 247, 0.14)"
          stroke="rgba(163, 113, 247, 0.55)"
          strokeWidth="4"
        />
      </svg>
      <div className="relative z-10 flex items-center justify-center">{children}</div>
    </div>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="px-4 py-20">
      <style>{`
        @keyframes wave-hand {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(18deg); }
          30% { transform: rotate(-10deg); }
          45% { transform: rotate(16deg); }
          60% { transform: rotate(-6deg); }
          75% { transform: rotate(0deg); }
        }
        @keyframes card-enter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-wave-hand {
          transform-origin: 70% 80%;
          animation: wave-hand 3s ease-in-out infinite;
        }
        .animate-card-enter {
          animation: card-enter 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Acerca de mí
        </h2>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* TEXTO PRINCIPAL CON SALUDO ANIMADO */}
          <div className="animate-card-enter group flex flex-col justify-center rounded-3xl border border-primary/25 bg-card/85 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_10px_28px_rgba(163,113,247,0.16)] sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-105">
                <Hand className="size-5 animate-wave-hand" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                ¡Hola! Soy Natalia
              </h3>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
Desarrolladora web. Armo aplicaciones y me gusta entender 
cómo funcionan desde adentro. Trabajo 
en todo el proceso, desde la interfaz hasta la lógica del servidor y 
la gestión de datos, sin perder de vista la calidad del software.
            </p>

            
          </div>

          {/* COLUMNA DERECHA: RASGOS + HEXÁGONO CON RASGO DE BONIFICACIÓN */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="animate-card-enter group flex items-center gap-3.5 rounded-2xl border border-primary/20 bg-card/85 p-4 backdrop-blur-md transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                <Brain className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  RASGO
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-foreground">
                  Especialista en commit definitivo
                </p>
              </div>
            </div>

            <div className="animate-card-enter group flex items-center gap-3.5 rounded-2xl border border-primary/20 bg-card/85 p-4 backdrop-blur-md transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110">
                <Coffee className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  RASGO
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-foreground">
                  Adicta a las infusiones
                </p>
              </div>
            </div>

            <div className="animate-card-enter group flex items-center gap-3.5 rounded-2xl border border-primary/20 bg-card/85 p-4 backdrop-blur-md transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110">
                <Moon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  RASGO
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-foreground">
                  Ave Nocturna
                </p>
              </div>
            </div>

            {/* HEXÁGONO + BONIFICACIÓN SECUNDARIA (DATOS) */}
            <div className="animate-card-enter group flex items-center gap-4 rounded-2xl border border-primary/35 bg-primary/10 p-4 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/65 hover:shadow-[0_10px_28px_rgba(163,113,247,0.2)]">
              <div className="relative shrink-0">
                <HexagonBadge className="size-14 text-primary transition-transform duration-200 group-hover:scale-105">
                  <Database className="size-5 text-primary" aria-hidden="true" />
                </HexagonBadge>
                <span className="absolute -right-2 -top-1.5 rounded-full border border-primary/50 bg-[#1a152c] px-2 py-0.5 text-[10px] font-bold text-primary">
                  Bonus
                </span>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                  CAMINO PARALELO · DATOS
                </p>
                <p className="mt-0.5 font-heading text-sm font-bold text-foreground sm:text-base">
                  Explorando SQL y datos en paralelo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}