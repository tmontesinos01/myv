import { FlaskConical, HeartHandshake, ShieldCheck, Stethoscope, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/src/components/section-heading'

type Feature = { icon: LucideIcon; title: string; copy: string }

const features: Feature[] = [
  {
    icon: Stethoscope,
    title: 'Atención integral',
    copy: 'Distintas especialidades y soluciones odontológicas para tus necesidades.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratorio propio',
    copy: 'El centro cuenta con laboratorio propio para elaborar trabajos odontológicos.',
  },
  {
    icon: ShieldCheck,
    title: 'Comodidad y seguridad',
    copy: 'Espacio climatizado, cafetería, alarma y monitoreo.',
  },
  {
    icon: HeartHandshake,
    title: 'Acompañamiento personalizado',
    copy: 'Te acompañamos antes, durante y después del tratamiento, incluso si sentís temor.',
  },
]

function FeatureCard({ feature: { icon: Icon, title, copy } }: { feature: Feature }) {
  return (
    <article className="feature-card">
      <div className="feature-icon"><Icon aria-hidden="true" /></div>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  )
}

export function FeaturesSection() {
  return (
    <section id="elegirnos" className="section features-section section-anchor">
      <div className="container">
        <SectionHeading
          eyebrow="POR QUÉ ELEGIRNOS"
          title="¿Por qué elegirnos?"
          copy="Conocé lo que ofrece MYV: atención integral, laboratorio propio, comodidad y acompañamiento personalizado."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => <FeatureCard key={feature.title} feature={feature} />)}
        </div>
      </div>
    </section>
  )
}
