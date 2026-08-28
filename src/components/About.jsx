import { GraduationCap, Puzzle, Sprout } from 'lucide-react'
import { highlights } from '../data/skills'
import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'

const icons = {
  'Quick Learner': Sprout,
  'Problem Solver': Puzzle,
  'Continuous Learner': GraduationCap,
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="About" title="About Me" />

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 reveal">
            <p className="text-light-100/70 leading-relaxed text-base">
              I&apos;m a final-year Computer Science and Engineering student at{' '}
              <span className="text-white font-medium">
                V.S.B. College of Engineering Technical Campus
              </span>
              , with a strong foundation in Java, full-stack web development, and SQL. I work
              across the stack — from building interfaces on the frontend, to APIs and business
              logic on the backend, to designing the databases that hold it all together — and
              I&apos;m always looking to pick up new tools and technologies along the way.
            </p>
            <p className="mt-5 text-light-100/70 leading-relaxed text-base">
              I am a quick learner, hardworking, and passionate about improving my technical
              skills through practical projects.
            </p>
          </div>

          <div className="lg:col-span-2 grid gap-4 reveal">
            {highlights.map((item) => {
              const Icon = icons[item.title]
              return (
                <Card
                  key={item.title}
                  className="p-5 hover:border-accent-cyan/50 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 rounded-lg bg-accent-gradient p-2.5">
                      <Icon size={18} className="text-white" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-white text-sm">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-light-100/60">{item.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
