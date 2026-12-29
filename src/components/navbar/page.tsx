import { useState } from 'react';
import { FolderKanban, Menu, X } from 'lucide-react';

const sections = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#about', label: 'Acerca de' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contacto', label: 'Contacto' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-black/60 px-6 py-3 shadow-lg shadow-black/40 backdrop-blur-xl"
      >
        {/* Logo / Nombre con enlace al inicio */}
        <a
          href="#inicio"
          className="flex items-center gap-2 rounded-full px-2 py-1 text-lg font-semibold text-white transition-colors hover:text-[var(--color-accent)]"
          onClick={() => setOpen(false)}
        >
          <span>natalia.dev</span>
        </a>

        {/* Enlaces de navegación en pantallas medianas y grandes */}
        <ul className="hidden items-center gap-2 md:flex">
          {sections.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón de Proyectos y menú hamburguesa para móviles */}
        <div className="flex items-center gap-2">
          <a
            href="#proyectos"
            className="hidden items-center gap-2 rounded-full border border-[var(--color-accent)]/60 px-4 py-2 text-sm font-bold text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-white hover:shadow-[0_0_15px_rgba(163,113,247,0.5)] sm:flex"
          >
            <FolderKanban className="size-4" aria-hidden="true" />
            Proyectos
          </a>

          <button
            type="button"
            className="rounded-full p-2 text-white hover:bg-white/5 md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </nav>

      {/* Menú desplegable para móviles */}
      <div
        id="menu-movil"
        className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-black/90 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? 'max-h-96 opacity-100 p-3' : 'pointer-events-none max-h-0 border-transparent opacity-0 p-0'
        }`}
      >
        <ul className="flex flex-col gap-1">
          {sections.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 font-semibold text-gray-300 hover:bg-white/5 hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#proyectos"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl bg-[var(--color-accent)] px-4 py-3 font-bold text-white shadow-md"
            >
              <FolderKanban className="size-4" aria-hidden="true" />
              Proyectos
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}