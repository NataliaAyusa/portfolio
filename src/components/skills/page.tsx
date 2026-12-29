export function SectionHeading({
  eyebrow,
  title,
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className="text-center">
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
      )}
      <Tag className="mt-2 text-balance font-heading text-4xl font-bold sm:text-5xl">{title}</Tag>
    </div>
  )
}

type SkillItem = {
  name: string
  icon?: string
  customSvg?: 'nextjs' | 'neon' | 'sql'
  invertOnDark?: boolean
}

type SkillCategory = {
  title: string
  items: SkillItem[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Lenguajes',
    items: [
      {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      },
      {
        name: 'TypeScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
      },
      {
        name: 'SQL',
        customSvg: 'sql',
      },
      {
        name: 'Java',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
      },
      {
        name: 'HTML5',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
      },
      {
        name: 'CSS3',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
      },
    ],
  },
  {
    title: 'Frameworks y Librerías',
    items: [
      {
        name: 'React',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
      {
        name: 'Next.js',
        customSvg: 'nextjs',
      },
      {
        name: 'Node.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-plain.svg',
      },
      {
        name: 'Spring Boot',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
      },
      {
        name: 'Tailwind CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
      },
    ],
  },
  {
    title: 'Bases de Datos',
    items: [
      {
        name: 'PostgreSQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'Neon',
        customSvg: 'neon',
      },
      {
        name: 'Supabase',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg',
      },
    ],
  },
  {
    title: 'Tecnologías y Herramientas',
    items: [
      {
        name: 'Prisma',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg',
        invertOnDark: true,
      },
      {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
      },
      {
        name: 'GitHub',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
        invertOnDark: true,
      },
      {
        name: 'Postman',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
      },
      {
        name: 'Jira',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg',
      },
      {
        name: 'Figma',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
      },
      {
        name: 'Vite',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
      },
    ],
  },
]

function CustomSkillLogo({ type }: { type: 'nextjs' | 'neon' | 'sql' }) {
  if (type === 'nextjs') {
    return (
      <svg viewBox="0 0 180 180" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
        <mask id="nextMask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
          <circle cx="90" cy="90" r="90" fill="white" />
        </mask>
        <g mask="url(#nextMask)">
          <circle cx="90" cy="90" r="86" fill="#09090b" stroke="white" strokeWidth="6" />
          <path
            d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
            fill="white"
          />
          <rect x="115" y="54" width="12" height="72" fill="white" />
        </g>
      </svg>
    )
  }

  if (type === 'neon') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" rx="9" fill="#00E599" fillOpacity="0.15" stroke="#00E599" strokeWidth="2.5" />
        <path
          d="M16 32V16l16 16V16"
          fill="none"
          stroke="#00E599"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
      <ellipse cx="24" cy="13" rx="14" ry="5.5" fill="none" stroke="#A371F7" strokeWidth="2.5" />
      <path d="M10 13v11c0 3.04 6.27 5.5 14 5.5s14-2.46 14-5.5V13" fill="none" stroke="#A371F7" strokeWidth="2.5" />
      <path d="M10 24v11c0 3.04 6.27 5.5 14 5.5s14-2.46 14-5.5V24" fill="none" stroke="#A371F7" strokeWidth="2.5" />
    </svg>
  )
}

export function SkillsSection() {
  return (
    <section id="habilidades" className="scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading title="Habilidades" />
        <p className="mt-3 text-base font-medium text-foreground/90 sm:text-lg">
          Mis lenguajes, frameworks, tecnologías y herramientas:
        </p>

        <div className="mt-10 space-y-9">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="font-heading text-base font-semibold text-primary">
                {category.title}
              </h3>

              <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex w-20 flex-col items-center gap-2"
                  >
                    <div className="flex h-12 w-12 items-center justify-center transition-transform duration-200 group-hover:scale-115 sm:h-14 sm:w-14">
                      {item.customSvg ? (
                        <CustomSkillLogo type={item.customSvg} />
                      ) : (
                        <img
                          src={item.icon}
                          alt={item.name}
                          className={`h-11 w-11 object-contain sm:h-12 sm:w-12 ${
                            item.invertOnDark ? 'brightness-0 invert' : ''
                          }`}
                        />
                      )}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}