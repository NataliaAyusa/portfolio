import { useState } from 'react'
import { Check, Mail, Sparkles } from 'lucide-react'

const EMAIL = 'tu-correo@ejemplo.com'
const WHATSAPP_URL = 'https://wa.me/5493863000000'
const GITHUB_URL = 'https://github.com/NataliaAyusa'
const LINKEDIN_URL = 'https://www.linkedin.com/'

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

function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.21 15.23C16.98 15.88 16.07 16.43 15.43 16.52C15 16.58 14.44 16.63 12.66 15.9C10.49 15 9.09 12.8 8.98 12.66C8.87 12.52 8.08 11.47 8.08 10.38C8.08 9.29 8.65 8.75 8.85 8.54C9.05 8.33 9.29 8.27 9.45 8.27C9.61 8.27 9.77 8.28 9.91 8.28C10.07 8.29 10.28 8.22 10.49 8.72C10.72 9.27 11.27 10.62 11.34 10.76C11.41 10.9 11.46 11.07 11.36 11.26C11.27 11.45 11.22 11.57 11.08 11.73C10.94 11.89 10.79 12.09 10.67 12.21C10.53 12.35 10.39 12.5 10.54 12.76C10.69 13.02 11.21 13.87 11.98 14.56C12.97 15.44 13.8 15.72 14.06 15.85C14.32 15.98 14.47 15.96 14.63 15.78C14.79 15.6 15.3 15.01 15.48 14.74C15.66 14.47 15.84 14.51 16.08 14.6C16.32 14.69 17.61 15.32 17.87 15.45C18.13 15.58 18.3 15.65 18.37 15.76C18.44 15.88 18.44 16.43 18.21 17.08Z" />
    </svg>
  )
}

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contacto" className="px-4 py-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-primary/25 bg-card/85 p-6 backdrop-blur-md sm:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* TEXTO */}
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              MULTIJUGADOR / CO-OP
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Trabajemos juntos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Disponible para oportunidades junior o trainee en desarrollo web,
               y abierta a QA y a datos. Si tenés una vacante o un proyecto para armar en equipo, escribime.
            </p>
          </div>

          {/* SOLO LOGOS (LINKEDIN, GITHUB, WHATSAPP Y COPIAR MAIL) */}
          <div className="flex items-center gap-3">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-secondary/80 text-primary transition-colors duration-200 hover:border-primary/60 hover:bg-primary/15"
            >
              <LinkedInLogo className="size-5" />
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-secondary/80 text-primary transition-colors duration-200 hover:border-primary/60 hover:bg-primary/15"
            >
              <GitHubLogo className="size-5" />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-secondary/80 text-primary transition-colors duration-200 hover:border-primary/60 hover:bg-primary/15"
            >
              <WhatsAppLogo className="size-5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Correo copiado' : `Copiar correo: ${EMAIL}`}
              title={copied ? '¡Correo copiado!' : `Copiar ${EMAIL}`}
              className="flex size-12 cursor-pointer items-center justify-center rounded-2xl border border-primary/40 bg-primary text-primary-foreground shadow-[0_0_20px_rgba(163,113,247,0.3)] transition-colors duration-200 hover:bg-primary/90"
            >
              {copied ? (
                <Check className="size-5" aria-hidden="true" />
              ) : (
                <Mail className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* PIE DE PÁGINA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-foreground/10 pt-5 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Natalia Ayusa Gramajo</p>
          <p className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Hecho con React, TypeScript y mate
          </p>
        </div>
      </div>
    </section>
  )
}