export function SectionHeading({
  eyebrow,
  title,
  as: Tag = 'h2',
}: {
  eyebrow: string
  title: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
      <Tag className="mt-2 text-balance font-heading text-4xl font-bold sm:text-5xl">{title}</Tag>
    </div>
  )
}

const skills = [
  { name: 'React', level: 9 },
  { name: 'TypeScript', level: 8 },
  { name: 'Tailwind CSS', level: 10 },
  { name: 'Next.js', level: 8 },
  { name: 'Accesibilidad', level: 7 },
  { name: 'Animación UI', level: 6 },
  { name: 'Node.js', level: 5 },
  { name: 'Testing', level: 6 },
]

const MAX_LEVEL = 10

export function SkillsSection() {
  return (
    <section id="habilidades" className="px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Panel de habilidades" title="Habilidades" />
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Competencias forjadas a partir de una sólida base academica, el estándar de calidad incorporado y horas de proyectos propios impulsados por pura curiosidad y autonomía.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="group rounded-2xl border border-foreground/10 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <p className="font-heading text-lg font-semibold">{skill.name}</p>
                <p className="text-sm font-bold text-primary">
                  Nivel {skill.level}
                  {skill.level === MAX_LEVEL && ' · Máximo'}
                </p>
              </div>
              <div
                className="mt-3 grid grid-cols-10 gap-1"
                role="meter"
                aria-label={`${skill.name}`}
                aria-valuemin={0}
                aria-valuemax={MAX_LEVEL}
                aria-valuenow={skill.level}
              >
                {Array.from({ length: MAX_LEVEL }, (_, i) => (
                  <span
                    key={i}
                    className={
                      i < skill.level
                        ? 'h-3 rounded-sm bg-primary transition-shadow group-hover:shadow-glow'
                        : 'h-3 rounded-sm bg-foreground/10'
                    }
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}