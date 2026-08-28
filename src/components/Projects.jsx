import { useMemo, useState } from 'react'
import { CheckCircle2, ExternalLink, Github } from 'lucide-react'
import { projectFilters, projects } from '../data/projects'
import SectionHeading from './ui/SectionHeading'
import Card from './ui/Card'
import Button from './ui/Button'

function ProjectCard({ project }) {
  return (
    <Card className="p-6 sm:p-8 reveal hover:border-accent-cyan/40 hover:-translate-y-1">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-white">{project.name}</h3>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-base-600 px-2.5 py-1 text-xs font-mono text-light-100/70"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-light-100/70 leading-relaxed">{project.description}</p>

      <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-light-100/65">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent-cyan" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.githubUrl && (
          <Button href={project.githubUrl} variant="outline" icon={Github} className="!px-4 !py-2 text-xs">
            View GitHub
          </Button>
        )}
        {project.liveUrl && (
          <Button href={project.liveUrl} variant="primary" icon={ExternalLink} className="!px-4 !py-2 text-xs">
            Live Demo
          </Button>
        )}
        {!project.githubUrl && !project.liveUrl && (
          <span className="text-xs font-mono text-light-100/40">Links coming soon</span>
        )}
      </div>
    </Card>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((p) => p.categories.includes(filter))
  }, [filter])

  return (
    <section id="projects" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          eyebrow="Work"
          title="Projects"
          subtitle="A few things I've built while learning to ship real, working software."
        />

        <div className="flex flex-wrap gap-2 mb-10 reveal">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium font-mono transition-all duration-200 border ${
                filter === f
                  ? 'bg-accent-gradient text-white border-transparent shadow-glow'
                  : 'border-base-600 text-light-100/60 hover:text-white hover:border-accent-cyan/50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
