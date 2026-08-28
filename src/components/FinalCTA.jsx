import { ArrowRight, Mail } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'

export default function FinalCTA() {
  return (
    <section className="px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px] pb-8">
        <Card glass className="p-10 sm:p-16 text-center reveal shadow-glow">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">
            Ready to build something meaningful?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-light-100/65">
            I&apos;m looking for an opportunity to start my software development career,
            contribute to real-world projects, and grow with a great team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="#projects" icon={ArrowRight}>
              View Projects
            </Button>
            <Button href="#contact" variant="outline" icon={Mail}>
              Contact Me
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
