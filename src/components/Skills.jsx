import { skillGroups } from '../data/skills'
import SectionHeading from './ui/SectionHeading'
import Card from './ui/Card'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Technologies I use regularly, grouped by area — no inflated percentages, just what I actually work with."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <Card key={group.category} className="p-6 reveal hover:border-accent-cyan/40">
              <h3 className="font-mono text-xs uppercase tracking-widest text-light-100/50 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-base-600 bg-base-900/40 px-3 py-1.5 text-sm text-light-100/85 font-mono transition-colors hover:border-accent-indigo hover:text-accent-cyan"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
