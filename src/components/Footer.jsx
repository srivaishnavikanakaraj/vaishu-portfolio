import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="px-6 lg:px-10 py-10 border-t border-base-600/60">
      <div className="mx-auto max-w-[1280px] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-white">{profile.name}</p>
          <p className="text-sm text-light-100/50">
            Computer Science Engineering Student | Aspiring Software Developer
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="rounded-lg border border-base-600 p-2 text-light-100/70 hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-lg border border-base-600 p-2 text-light-100/70 hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className="rounded-lg border border-base-600 p-2 text-light-100/70 hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-light-100/35 font-mono">
        © 2026 Sri Vaishnavi K. All Rights Reserved.
      </p>
    </footer>
  )
}
