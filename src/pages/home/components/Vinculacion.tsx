import { CalendarDays, Handshake, Layers, Users } from 'lucide-react';
import Reveal from '@/components/base/Reveal';
import TargetDart from './TargetDart';
import './vinculacion.css';

const modos = [
  {
    icon: Handshake,
    title: 'Asesoramiento externo',
    description:
      'Analizamos la situación del cliente y elaboramos un plan de acción con las medidas recomendadas. La ejecución permanece a cargo del cliente.',
  },
  {
    icon: Users,
    title: 'Acompañamiento y co-implementación',
    description:
      'Nos integramos al equipo del cliente para diseñar y ejecutar soluciones de manera colaborativa.',
  },
  {
    icon: TargetDart,
    title: 'Dirección externa de proyectos',
    description:
      'Asumimos temporalmente la conducción de iniciativas específicas, con facultades delegadas por la dirección de la empresa.',
  },
  {
    icon: CalendarDays,
    title: 'Asesoría continua de cabecera',
    description:
      'Mantenemos un vínculo profesional permanente, brindando asesoramiento y acompañamiento en decisiones estratégicas y consultas recurrentes.',
  },
  {
    icon: Layers,
    title: 'Operación tercerizada (Managed Services)',
    description:
      'Asumimos la gestión y ejecución integral de una función o proceso empresarial mediante nuestros propios equipos y recursos, conforme al alcance y los estándares acordados.',
  },
];

export default function Vinculacion() {
  return (
    <section id="vinculacion" className="vinculacion-section w-full scroll-mt-20">
      <div className="site-container">
        <Reveal className="flex items-center gap-4">
          <span className="h-0.5 w-10 bg-brand" aria-hidden="true" />
          <span className="text-[12px] uppercase tracking-[0.35em] text-ink-gray">
            Modos de vinculación
          </span>
        </Reveal>

        <div className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-6">
            <h2 className="max-w-[19ch] font-serif text-4xl font-medium leading-[1.04] text-ink-soft md:text-6xl">
              Cinco formas de <span className="italic text-brand">trabajar</span> con GBL.
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6">
            <p className="max-w-xl text-base font-light leading-relaxed text-ink-charcoal md:text-lg lg:border-l-2 lg:border-brand lg:pl-8">
              Distintas modalidades de vinculación, pensadas para adaptarse a la naturaleza de cada
              necesidad y al alcance de cada proyecto.
            </p>
          </Reveal>
        </div>

        <div className="vinculacion-modos">
          {modos.map(({ icon: Icon, title, description }, index) => (
            <Reveal as="article" key={title} className="vinculacion-modo" sequenceIndex={index}>
              <span className="vinculacion-icon">
                <Icon strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-medium md:text-3xl">{title}</h3>
              <span className="vinculacion-rule" aria-hidden="true" />
              <p className="text-sm font-light leading-relaxed md:text-base">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
