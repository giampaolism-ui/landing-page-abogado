import { Building2, Laptop, SquareStack } from 'lucide-react';
import Reveal from '@/components/base/Reveal';
import './prestacion.css';

const opciones = [
  {
    icon: Building2,
    title: 'Presencial',
    description: 'Intervención en las instalaciones del cliente o donde lo requiera la operación.',
  },
  {
    icon: Laptop,
    title: 'Remota',
    description:
      'Trabajo a distancia mediante entornos digitales seguros de intercambio documental, con la misma coordinación y control de calidad que una intervención presencial.',
  },
  {
    icon: SquareStack,
    title: 'Híbrida',
    description: 'Combinación de ambas según la etapa de la intervención.',
  },
];

export default function Prestacion() {
  return (
    <section id="prestacion" className="prestacion-section w-full scroll-mt-20">
      <div className="site-container">
        <Reveal>
          <h2 className="prestacion-heading text-4xl font-medium leading-[1.04] md:text-6xl">
            Modalidades de <span>prestación</span>
          </h2>
        </Reveal>

        <div className="prestacion-options">
          {opciones.map(({ icon: Icon, title, description }) => (
            <article key={title} className="prestacion-option">
              <Icon className="prestacion-icon" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="text-2xl font-medium md:text-3xl">{title}</h3>
                <p className="text-sm leading-relaxed md:text-base">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
