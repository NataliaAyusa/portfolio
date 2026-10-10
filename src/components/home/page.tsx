import { Code2, Laptop, Rocket, Sparkles } from 'lucide-react'

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

function Plumbob({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 32"
      aria-hidden="true"
      className={cn(
        'animate-float text-primary drop-shadow-[0_0_8px_#a371f7]',
        className
      )}
    >
      <polygon
        points="10,0 20,13 10,32 0,13"
        fill="currentColor"
      />

      <polygon
        points="10,0 20,13 10,15"
        fill="white"
        opacity="0.35"
      />

      <polygon
        points="0,13 10,15 10,32"
        fill="black"
        opacity="0.2"
      />
    </svg>
  )
}

const thoughts = [
  {
    Icon: Code2,
    label: 'Código',
    delay: '0s',
  },
  {
    Icon: Rocket,
    label: 'Cohete',
    delay: '0.6s',
  },
  {
    Icon: Laptop,
    label: 'Laptop',
    delay: '1.2s',
  },
]

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="
        flex
        min-h-svh
        flex-col
        items-center
        justify-center
        px-4
        pb-12
        pt-24
      "
    >
      {/* Contenedor general más pequeño */}
      <div className="flex w-full max-w-sm animate-rise flex-col items-center">

        {/* =========================
            PENSAMIENTOS
        ========================== */}
        <div
          className="relative flex flex-col items-center"
          aria-label="Pensando en código, cohetes y laptops"
        >
          <div
            className="
              flex
              items-center
              gap-3
              rounded-full
              border
              border-primary/30
              bg-card/90
              px-5
              py-2.5
              shadow-[0_0_25px_rgba(168,85,247,0.25)]
              backdrop-blur-md
            "
          >
            {thoughts.map(({ Icon, label, delay }) => (
              <span
                key={label}
                className="
                  flex
                  size-9
                  animate-float
                  items-center
                  justify-center
                  rounded-full
                  bg-primary/15
                  text-primary
                "
                style={{
                  animationDelay: delay,
                }}
              >
                <Icon
                  className="size-4"
                  aria-hidden="true"
                />

                <span className="sr-only">
                  {label}
                </span>
              </span>
            ))}
          </div>

          {/* Burbujas */}
          <span
            className="
              mt-2
              size-4
              rounded-full
              border
              border-primary/20
              bg-card
            "
            aria-hidden="true"
          />

          <span
            className="
              mt-1
              size-2
              rounded-full
              border
              border-primary/20
              bg-card
            "
            aria-hidden="true"
          />
        </div>

        {/* =========================
            TARJETA PRINCIPAL
        ========================== */}
        <article
          className="
            mt-3
            w-full
            rounded-3xl
            border
            border-primary/30
            bg-card/80
            p-5
            shadow-[0_0_40px_rgba(0,0,0,0.8)]
            backdrop-blur-md
          "
        >

          {/* =========================
              FOTO + ESTADO
          ========================== */}
          <div className="flex items-center justify-center gap-4">

            {/* Foto */}
            <div className="relative">

              {/* Plumbob */}
              <Plumbob
                className="
                  absolute
                  -top-11
                  left-1/2
                  h-9
                  w-5
                  -translate-x-1/2
                "
              />

              {/* Marco de foto */}
              <div
                className="
                  rounded-full
                  bg-primary
                  p-1
                  shadow-[0_0_20px_rgba(168,85,247,0.45)]
                "
              >
                <img
                  src="/images/perfil.png"
                  alt="Retrato de Natalia"
                  className="
                    size-28
                    rounded-full
                    border-4
                    border-card
                    object-cover
                  "
                />
              </div>
            </div>

            {/* Estado */}
            <div
              className="
                flex
                flex-col
                items-center
                gap-1.5
                rounded-2xl
                border
                border-primary/40
                bg-primary/10
                px-2
                py-3
                shadow-[0_0_15px_rgba(168,85,247,0.1)]
              "
              role="status"
              aria-label="Estado de ánimo: ANALÍTICA"
            >
              <Sparkles
                className="size-4 text-primary"
                aria-hidden="true"
              />

              <span
                className="
                  font-heading
                  text-xs
                  font-bold
                  tracking-[0.3em]
                  text-primary
                  [writing-mode:vertical-rl]
                "
              >
                ANALÍTICA
              </span>
            </div>
          </div>

          {/* =========================
              INFORMACIÓN
          ========================== */}
          <div className="mt-4 text-center">

            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-widest
                text-muted-foreground
              "
            >
              Técnica en Desarrollo y Calidad de Software
            </p>

            <h1
              className="
                mt-1
                text-balance
                font-heading
                text-3xl
                font-bold
                text-foreground
              "
            >
              Natalia Ayusa Gramajo
            </h1>
          </div>

          {/* =========================
              ESTADO / ACTIVIDAD
          ========================== */}
          <div
            className="
              mt-4
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-primary/20
              bg-secondary/80
              p-2.5
            "
          >
            <span
              className="
                flex
                size-8
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-primary
                text-primary-foreground
                shadow-[0_0_10px_rgba(168,85,247,0.5)]
              "
            >
              <Sparkles
                className="size-4"
                aria-hidden="true"
              />
            </span>

            <div className="min-w-0 flex-1">

              <div className="flex items-center justify-between gap-2">
                <p className="font-heading text-sm font-semibold">
                  Resolviendo
                </p>

                <span className="text-xs font-bold text-primary">
                  +3
                </span>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Transformando requerimientos confusos en código limpio.
              </p>
            </div>
          </div>

          {/* =========================
              BOTONES
          ========================== */}
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">

            <a
              href="#proyectos"
              className="
                flex-1
                rounded-full
                bg-primary
                px-5
                py-2.5
                text-center
                text-sm
                font-bold
                text-primary-foreground
                transition-all
                hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]
                hover:scale-[1.02]
              "
            >
              Ver proyectos
            </a>

            <a
              href="#about"
              className="
                flex-1
                rounded-full
                border
                border-primary/30
                px-5
                py-2.5
                text-center
                text-sm
                font-bold
                text-foreground
                transition-all
                hover:bg-primary/10
                hover:scale-[1.02]
              "
            >
              Sobre mí
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}