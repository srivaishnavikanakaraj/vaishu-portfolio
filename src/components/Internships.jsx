import { Briefcase } from 'lucide-react'
import { internships } from '../data/internships'
import SectionHeading from './ui/SectionHeading'
import Card from './ui/Card'

export default function Internships() {
  return (
    <section id="internships" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="Experience" title="Internships" />

        <div className="relative pl-8 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-base-600"
          />
          <ol className="space-y-8">
            {internships.map((item) => (
              <li key={item.role} className="relative reveal">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-10 top-1.5 h-4 w-4 rounded-full bg-accent-gradient ring-4 ring-base-900"
                />
                <Card className="p-6 hover:border-accent-cyan/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Briefcase size={20} className="text-accent-cyan shrink-0" />
                      <div>
                        <h3 className="font-display font-semibold text-white text-base">
                          {item.role}
                        </h3>
                        <p className="text-sm text-light-100/60">{item.company}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-light-100/50 whitespace-nowrap">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-light-100/70 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-base-600 px-2.5 py-1 text-xs font-mono text-light-100/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
