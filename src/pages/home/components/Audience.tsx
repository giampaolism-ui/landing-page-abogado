import Reveal from '@/components/base/Reveal';
import ZoomImage from '@/components/base/ZoomImage';
import { Link } from 'react-router-dom';

const audiences = [
  {
    title: 'MiPyMEs',
    subtitle: 'Micro, pequeñas y medianas empresas',
    description:
      'Emprendimientos y compañías en plena etapa de crecimiento, que necesitan un asesoramiento de nivel corporativo sin la estructura de costos ni la rigidez de un estudio tradicional. Muchas veces enfrentan por primera vez decisiones legales, impositivas o financieras sin un criterio interno formado para resolverlas.',
    companyType: 'mipyme',
    image: '/images/audience-mipymes.jpg',
  },
  {
    title: 'Grandes Empresas',
    subtitle: 'Corporaciones & grupos empresarios',
    description:
      'Compañías consolidadas, grupos empresariales y corporaciones que requieren un aliado capaz de coordinar múltiples disciplinas sobre un mismo objetivo de negocio, con la agilidad de respuesta que una estructura corporativa interna no siempre logra sostener.',
    companyType: 'gran-empresa',
    image: '/images/audience-grandes-empresas.jpg',
  },
];

const grupos = [
  {
    label: 'Sectores de la economía',
    items: ['Primario', 'Secundario', 'Terciario', 'Cuaternario'],
  },
  {
    label: 'Foco especial',
    items: ['Agroindustria', 'Energía', 'Economía del conocimiento'],
  },
  {
    label: 'Tipo de capital',
    items: ['Público', 'Privado', 'Mixto'],
  },
  {
    label: 'Origen del capital',
    items: ['Nacional', 'Extranjero', 'Mixto'],
  },
];

export default function Audience() {
  return (
    <section id="a-quienes" className="bg-brand-50 w-full">
      <div className="site-container home-section-space">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-brand"></span>
            <span className="text-[12px] tracking-[0.35em] uppercase text-ink-gray">
              Segmentos
            </span>
          </div>
        </Reveal>

        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif font-medium text-4xl md:text-6xl leading-[1.04] text-ink-soft">
              Segmentamos por tamaño,
              <br />
              acompañamos por
              <span className="italic text-brand"> necesidad.</span>
            </h2>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5 flex lg:items-end">
            <p className="text-base md:text-lg text-ink-charcoal font-light leading-relaxed lg:pb-2">
              Adaptamos la profundidad del trabajo a la escala y la naturaleza de cada organización,
              sin importar su estadío de desarrollo.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {audiences.map((item, i) => (
            <Reveal key={item.title} delay={i * 140}>
              <article className="home-feature-card group flex h-full flex-col border border-brand-900/10 bg-white">
                <div className="relative overflow-hidden w-full aspect-[16/10] max-h-[22rem] bg-brand-100">
                  <ZoomImage
                    src={item.image}
                    alt={item.title}
                    title={`${item.title} — Giampaoli Business & Law`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-brand/35"></div>
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-7">
                  <span className="text-[11.04px] tracking-[0.28em] uppercase text-brand font-medium">
                    {item.subtitle}
                  </span>

                  <h3 className="mt-3 font-serif text-2xl md:text-3xl font-medium text-ink-soft">
                    {item.title}
                  </h3>

                  <span className="mt-4 block h-px w-14 bg-brand"></span>

                  <p className="mt-5 text-sm md:text-base text-ink-charcoal font-light leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <Link to={`?tipo_empresa=${item.companyType}#contacto`} className="inline-flex max-w-full items-center gap-3 bg-brand px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                      Agendar una cita <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 md:mt-12">
          <div className="border border-brand-900/12 bg-white p-5 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-10">
              {grupos.map((grupo) => (
                <div key={grupo.label}>
                  <span className="text-[12px] tracking-[0.28em] uppercase text-ink-gray font-medium">
                    {grupo.label}
                  </span>

                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                    {grupo.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm md:text-base text-ink-charcoal font-light flex items-center gap-3"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-9 w-full border-t border-brand/25 pt-7">
            <p className="text-sm md:text-base text-ink-charcoal font-light leading-relaxed max-w-4xl">
              Dentro del primer segmento, el ritmo de crecimiento y la etapa de financiación de una
              empresa tecnológica pueden catalogarla como{' '}
              <span className="text-brand font-medium">startup</span> o{' '}
              <span className="text-brand font-medium">scaleup</span>, lo cual requiere una dinámica
              de trabajo particular para la cual estamos especialmente capacitados.
            </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
