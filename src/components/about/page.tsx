 import { Brain, Moon, Database } from 'lucide-react'

 function MateIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Cuerpo del mate (forma de calabaza redonda con base plana) */}
      <path d="M6 10H18V12C18 16.5 15.3 20 12 20C8.7 20 6 16.5 6 12V10Z" />
      {/* Virola superior / Borde */}
      <path d="M5 10H19C19 8.5 17.5 7.5 16 7.5H8C6.5 7.5 5 8.5 5 10Z" />
      {/* Línea de brillo en el costado */}
      <path d="M8 13C8 14.5 9 16 10 16.5" />
      {/* Bombilla completamente recta hacia arriba */}
      <path d="M13 9.5L16 0.5" />
    </svg>
  )
}

const traits = [
  { 
    Icon: Brain, 
    label: 'Rasgo', 
    value: 'Especialista en commit definitivo'
  },
  { 
    Icon: MateIcon, // ¡Aquí usas tu propio icono de mate morado!
    label: 'Rasgo', 
    value: 'Adicta al Mate' 
  },
  { 
    Icon: Moon, 
    label: 'Rasgo', 
    value: 'Ave Nocturna' 
  },
]

export function AboutSection() {
  return (
    <section id="acerca" className="px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold text-white mb-6">Acerca de mí</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-5">
          <div className="rounded-3xl border border-foreground/10 bg-card p-6 md:col-span-3 md:p-8">
            <h3 className="font-heading text-xl font-semibold">Biografía</h3>
            <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p className="text-pretty">
                Hola, soy Natalia, Técnica en Desarrollo y Calidad de Software. 
              </p>
              <p className="text-pretty">
                Me apasiona entender cómo funciona el software desde sus cimientos y asegurar que cada línea de código tenga un propósito. Aunque mi mira actual está puesta en el mundo de los datos y el análisis, mi formación técnica me permite abordar los problemas de forma integral. Busco sumarme a un equipo donde pueda aportar mi experiencia en calidad y desarrollo, seguir aprendiendo y crecer profesionalmente.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:col-span-2">
            <div className="rounded-3xl border border-primary/40 bg-primary/10 p-6">
              <div className="flex items-center gap-2 text-primary">
                <Database aria-hidden="true" className="size-5"/>
                <p className="text-sm font-bold uppercase tracking-widest">Aspiración</p>
              </div>
              <p className="mt-2 font-heading text-xl font-semibold text-balance">
                Dominar el universo de los datos
              </p>
              <div className="mt-4 flex gap-1" aria-label="Progreso: nivel 3 de 4">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={
                      i < 2
                        ? 'h-2 flex-1 rounded-full bg-primary shadow-glow'
                        : 'h-2 flex-1 rounded-full bg-foreground/10'
                    }
                  />
                ))}
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {traits.map(({ Icon, label, value }) => (
                <li
                  key={value}
                  className="flex items-center gap-3 rounded-2xl border border-foreground/10 bg-card p-4 transition-colors hover:border-primary/50"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      {label}
                    </p>
                    <p className="font-heading font-semibold">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
