import { GraduationCap } from 'lucide-react'
import { education } from '../data/education'
import SectionHeading from './ui/SectionHeading'
import Card from './ui/Card'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="Education" title="Academic Background" />

        <div className="relative pl-8 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-base-600"
          />
          <ol className="space-y-8">
            {education.map((item) => (
              <li key={item.degree} className="relative reveal">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-10 top-1.5 h-4 w-4 rounded-full bg-accent-gradient ring-4 ring-base-900"
                />
                <Card className="p-6 hover:border-accent-cyan/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <GraduationCap size={20} className="text-accent-cyan" />
                      <h3 className="font-display font-semibold text-white text-base">
                        {item.degree}
                      </h3>
                    </div>
                    {item.duration && (
                      <span className="font-mono text-xs text-light-100/50">
                        {item.duration}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-light-100/60">{item.institution}</p>
                  <p className="mt-2 text-sm font-medium text-accent-cyan">{item.detail}</p>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
