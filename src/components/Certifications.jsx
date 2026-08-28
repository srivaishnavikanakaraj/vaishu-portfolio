import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'
import SectionHeading from './ui/SectionHeading'
import Card from './ui/Card'

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="Credentials" title="Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert) => (
            <Card
              key={cert.title}
              className="p-6 reveal hover:border-accent-cyan/40 hover:-translate-y-1"
            >
              <Award size={20} className="text-accent-cyan mb-4" />
              <h3 className="font-display font-semibold text-white text-sm leading-snug">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-sm text-light-100/60">{cert.issuer}</p>
              {cert.certUrl && (
                <a
                  href={cert.certUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-accent-cyan hover:underline"
                >
                  View Certificate <ExternalLink size={12} />
                </a>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
