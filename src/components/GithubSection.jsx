import { Github } from 'lucide-react'
import { profile } from '../data/profile'
import Card from './ui/Card'
import Button from './ui/Button'

export default function GithubSection() {
  return (
    <section className="py-16 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <Card glass className="p-10 sm:p-14 text-center reveal">
          <Github size={32} className="mx-auto text-accent-cyan" />
          <h2 className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-white">
            Explore My Code
          </h2>
          <p className="mt-3 max-w-lg mx-auto text-light-100/65">
            I enjoy learning through projects and continuously improving my development skills.
          </p>
          <div className="mt-7">
            <Button href={profile.github} target="_blank" rel="noreferrer" icon={Github} iconPosition="left">
              GitHub Profile
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
