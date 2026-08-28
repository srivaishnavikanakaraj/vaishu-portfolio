import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { profile } from '../data/profile'
import Button from './ui/Button'
import Card from './ui/Card'

const stack = ['Java', 'SQL', 'React.js', 'Node.js', 'MongoDB']

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden"
    >
      {/* ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-accent-indigo/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-32 h-[320px] w-[320px] rounded-full bg-accent-cyan/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1280px] grid lg:grid-cols-2 gap-14 items-center">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-accent-cyan mb-6">
            <Sparkles size={14} />
            Hi, I&apos;m Sri Vaishnavi 👋
          </p>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.1] text-white">
            Computer Science Student &amp; Aspiring Software Developer
          </h1>

          <p className="mt-6 text-light-100/65 text-lg leading-relaxed max-w-xl">
            I build practical web applications and enjoy solving problems using Java and
            modern web technologies.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs text-light-100/70">
            {stack.map((tech, i) => (
              <span key={tech} className="flex items-center gap-2">
                <span className="rounded-md border border-base-600 px-2.5 py-1">{tech}</span>
                {i < stack.length - 1 && <span className="text-accent-indigo">•</span>}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#projects" icon={ArrowRight}>
              View My Projects
            </Button>
            <Button href={profile.resumeUrl} variant="outline" icon={Download}>
              Download Resume
            </Button>
          </div>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-1 text-sm text-light-100/60 hover:text-accent-cyan transition-colors"
          >
            Let&apos;s Connect <ArrowRight size={14} />
          </a>
        </div>

        {/* Code editor mockup visual */}
        <div className="reveal [animation-delay:150ms]">
          <Card glass className="relative mx-auto max-w-md shadow-glow">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-base-600/60">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-light-100/50">about-me.js</span>
            </div>
            <pre className="p-5 font-mono text-[13px] leading-relaxed text-light-100/80 overflow-x-auto">
<span className="text-accent-indigo">const</span> <span className="text-accent-cyan">developer</span> = {'{'}
{'\n  '}<span className="text-light-100/60">name:</span> <span className="text-green-300">'Sri Vaishnavi K'</span>,
{'\n  '}<span className="text-light-100/60">role:</span> <span className="text-green-300">'Final-year CSE Student'</span>,
{'\n  '}<span className="text-light-100/60">stack:</span> [<span className="text-green-300">'Java'</span>, <span className="text-green-300">'React'</span>, <span className="text-green-300">'Node'</span>, <span className="text-green-300">'MongoDB'</span>],
{'\n  '}<span className="text-light-100/60">status:</span> <span className="text-green-300">'open to entry-level roles'</span>,
{'\n'}{'}'}<span className="text-light-100/40">;</span>
{'\n\n'}<span className="text-light-100/40">// building things, one commit at a time</span>
{'\n'}<span className="inline-block h-4 w-2 bg-accent-cyan animate-blink align-middle" />
            </pre>
          </Card>
        </div>
      </div>
    </section>
  )
}
