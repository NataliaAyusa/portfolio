'use client'

import { useState } from 'react'
import { BookOpen, Code2, Database, Layers } from 'lucide-react'

type ProjectShot = {
  src: string
  caption: string
  tag: string
}

type ProjectItem = {
  id: string
  category: 'Full-Stack' | 'Datos & SQL'
  title: string
  description: string
  shots: ProjectShot[]
  techs: string[]
  repoUrl: string
  ctaLabel: string
}

const filters = ['Todos', 'Full-Stack', 'Datos & SQL'] as const
type FilterOption = (typeof filters)[number]

const projects: ProjectItem[] = [
  {
    id: 'testVocacional',
    category: 'Full-Stack',
    title: 'Test Vocacional',
    description:
      'Plataforma de orientación vocacional con test RIASEC, comparador de carreras y reseñas de estudiantes.',
    shots: [
      {
        src: '/images/infocarreras-1.png',
        caption: 'Inicio y test RIASEC',
        tag: '01 · UI',
      },
      {
        src: '/images/infocarreras-2.png',
        caption: 'Comparador de carreras',
        tag: '02 · Flujo',
      },
      {
        src: '/images/infocarreras-3.png',
        caption: 'Reseñas y detalle',
        tag: '03 · Datos',
      },
    ],
    techs: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Supabase'],
    repoUrl: 'https://github.com/NataliaAyusa',
    ctaLabel: 'GitHub',
  },
  {
    id: 'top-alfajor',
    category: 'Full-Stack',
    title: 'Top Alfajor',
    description:
      'Tienda online de alfajores con catálogo por marca, carrito y panel de administración con login.',
    shots: [
      {
        src: '/images/catalogo-completo.png',
        caption: 'Catálogo completo por marca',
        tag: '01 · Catálogo',
      },
      {
        src: '/images/carrito.png',
        caption: 'Carrito de compras',
        tag: '02 · Carrito',
      },
      {
        src: '/images/formulario-carga.png',
        caption: 'Formulario de carga admin',
        tag: '03 · Admin',
      },
      {
        src: '/images/estadisticas-venta.png',
        caption: 'Estadísticas de venta',
        tag: '04 · Métricas',
      },
    ],
    techs: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'Cloudinary'],
    repoUrl: 'https://github.com/NataliaAyusa/Tproductos.git',
    ctaLabel: 'Código y README',
  },
]

function AdvancingShotsStrip({ shots }: { shots: ProjectShot[] }) {
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({})
  const loopShots = [...shots, ...shots]

  return (
    <div className="group/strip relative mt-5 overflow-hidden rounded-2xl border border-primary/25 bg-[#0e0b18] p-2.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#0e0b18] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#0e0b18] to-transparent" />

      <div className="animate-shots-advance flex w-max gap-3 group-hover/strip:[animation-play-state:paused]">
        {loopShots.map((shot, index) => {
          const key = `${shot.src}-${index}`
          const isBroken = brokenMap[key]

          return (
            <figure
              key={key}
              className="w-44 shrink-0 overflow-hidden rounded-xl border border-primary/20 bg-[#171226]"
            >
              <div className="relative flex h-24 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-[#18132b] to-[#110d1f]">
                {!isBroken ? (
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    onError={() =>
                      setBrokenMap((prev) => ({ ...prev, [key]: true }))
                    }
                    className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
                  />
                ) : (
                  <span className="px-2 text-center text-[11px] font-medium text-primary/80">
                    {shot.src.split('/').pop()}
                  </span>
                )}

                <span className="absolute left-2 top-2 rounded-md border border-primary/40 bg-[#120e1f]/90 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                  {shot.tag}
                </span>
              </div>

              <figcaption className="truncate px-2.5 py-1.5 text-[11px] text-muted-foreground">
                {shot.caption}
              </figcaption>
            </figure>
          )
        })}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('Todos')

  const filteredProjects =
    selectedFilter === 'Todos'
      ? projects
      : projects.filter((project) => {
          if (selectedFilter === 'Full-Stack') return project.category === 'Full-Stack'
          return project.techs.some((t) =>
            ['SQL', 'PostgreSQL', 'Neon', 'Supabase'].includes(t),
          )
        })

  return (
    <section id="proyectos" className="scroll-mt-24 px-4 py-24">
      <style>{`
        @keyframes shots-advance {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-shots-advance {
          animation: shots-advance 22s linear infinite;
        }
      `}</style>

      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              LO QUE ESTUVE ARMANDO
            </p>
            <h2 className="mt-2 font-heading text-4xl font-bold text-foreground sm:text-5xl">
              Proyectos
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const active = selectedFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(163,113,247,0.45)]'
                      : 'border border-primary/25 bg-card/80 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-3xl border border-primary/30 bg-gradient-to-b from-[#1a142c] via-[#141022] to-[#100d1b] p-6 shadow-[0_0_35px_rgba(163,113,247,0.14)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/55 hover:shadow-[0_14px_38px_rgba(163,113,247,0.22)]"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  {project.category === 'Full-Stack' ? (
                    <Layers className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Database className="size-3.5" aria-hidden="true" />
                  )}
                  {project.category}
                </span>

                <h3 className="mt-4 font-heading text-2xl font-bold text-foreground">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <AdvancingShotsStrip shots={project.shots} />

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-primary/20 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-primary/15 pt-4">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  <Code2 className="size-3.5 opacity-80" aria-hidden="true" />
                  <span>{project.ctaLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}