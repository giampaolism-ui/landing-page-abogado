import { Clock, Layers } from 'lucide-react';
import Reveal from '@/components/base/Reveal';
import TargetDart from './TargetDart';
import './modalidades.css';

const modalidades = [
  {
    icon: Layers,
    title: 'Precio cerrado',
    subtitle: 'Fixed Fee',
    description:
      'Honorario único para un alcance y entregables definidos de antemano. El cliente conoce el costo total desde el inicio.',
  },
  {
    icon: Clock,
    title: 'Tiempo y materiales',
    subtitle: 'Time & Materials — T&M',
    description:
      'Honorarios según la dedicación efectiva de los profesionales, medida por hora, día o mes.',
  },
  {
    icon: TargetDart,
    title: 'Fee de éxito',
    subtitle: 'Success Fee',
    description:
      'Honorarios sujetos al logro de un resultado previamente acordado y verificable.',
  },
];

export default function Modalidades() {
  return (
    <section id="modalidades" className="contratacion-section w-full scroll-mt-20 bg-warm">
      <div className="site-container contratacion-layout">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-0.5 w-10 shrink-0 bg-brand" aria-hidden="true" />
            <span className="text-[12px] uppercase tracking-[0.35em] text-ink-gray">
              Modalidades de contratación
            </span>
          </div>
          <h2 className="contratacion-heading text-4xl font-medium leading-[1.04] text-ink-soft md:text-6xl">
            <span className="block text-balance">
              Tres modalidades de <span className="italic text-brand">contratación</span>
            </span>
            <span className="block">con GBL.</span>
          </h2>
          <span className="mt-7 block h-0.5 w-16 bg-brand" aria-hidden="true" />
          <p className="mt-6 text-base font-light leading-relaxed text-ink-gray md:text-lg">
            Adaptamos las condiciones de contratación a la naturaleza del requerimiento, el alcance
            del trabajo y la dedicación profesional necesaria.
          </p>
        </Reveal>

        <div className="contratacion-options">
          {modalidades.map(({ icon: Icon, title, subtitle, description }, index) => (
            <Reveal as="article" key={title} className="contratacion-option" sequenceIndex={index}>
              <Icon className="contratacion-icon" strokeWidth={1.5} aria-hidden="true" />
              <div className="contratacion-copy">
                <h3 className="text-2xl font-medium md:text-3xl">{title}</h3>
                <p className="contratacion-subtitle text-sm" lang="en">{subtitle}</p>
                <p className="contratacion-description text-sm font-light leading-relaxed md:text-base">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
