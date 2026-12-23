import Image from 'next/image'
import { Baby, Heart, ShieldCheck, Siren, type LucideIcon } from 'lucide-react'
import aboutImage from '@/public/images/about-profesional-paciente.webp'
import { SectionHeading } from '@/src/components/section-heading'

const benefits: { text: string; icon: LucideIcon }[] = [
  { text: 'Descuentos a jubilados y pensionados', icon: ShieldCheck },
  { text: 'Acompañamiento personalizado', icon: Heart },
  { text: 'Odontopediatría', icon: Baby },
  { text: 'Atención de urgencias', icon: Siren },
]

export function AboutSection() {
  return (
    <section className="section about-section">
      <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div id="nosotros" className="section-anchor">
          <SectionHeading eyebrow="SOBRE NOSOTROS" title="Tu sonrisa, nuestra historia.">
            <div className="about-image">
              <Image
                src={aboutImage}
                alt="Odontóloga realizando un control dental a una paciente en el consultorio."
                fill
                sizes="(min-width: 1200px) 540px, (min-width: 1024px) calc((100vw - 120px) / 2), (min-width: 768px) calc(100vw - 40px), calc(100vw - 32px)"
                className="object-cover object-[50%_35%]"
                placeholder="blur"
              />
            </div>
          </SectionHeading>
        </div>
        <div>
          <div className="section-heading">
            <p>En Centro Odontológico MYV creemos que una buena salud bucal comienza con una atención cercana, profesional y de confianza.</p>

            <p>El Centro Odontológico MYV cuenta con habilitación del Ministerio de Salud.</p>
          </div>
          <div className="about-benefits">
            <h3 className="about-benefits-title">BENEFICIOS</h3>
            <ul>
              {benefits.map(({ text, icon: Icon }) => (
                <li key={text}>
                  <span className="about-benefit-icon"><Icon aria-hidden="true" /></span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
