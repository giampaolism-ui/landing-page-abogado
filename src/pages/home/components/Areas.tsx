import Reveal from '@/components/base/Reveal';
import ZoomImage from '@/components/base/ZoomImage';
import { areas } from '@/mocks/giampaoli';
import { Link } from 'react-router-dom';

export default function Areas() {
  return (
    <section id="areas" className="brand-texture w-full">
      <div className="site-container home-section-space">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-warm/50"></span>
            <span className="text-[12px] tracking-[0.35em] uppercase text-warm">
              Áreas de expertise
            </span>
          </div>
        </Reveal>

        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif font-medium text-4xl md:text-6xl leading-[1.04] text-warm">
              Cuatro disciplinas,
              <br />
              un mismo <span className="italic text-brand-200">equipo.</span>
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 flex lg:items-end">
            <p className="text-base md:text-lg text-warm font-light leading-relaxed lg:pb-2">
              Cada área trabaja de forma coordinada con las demás para que ninguna decisión de tu
              empresa quede resuelta de forma aislada.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {areas.map((area, i) => (
            <Reveal key={area.number} delay={(i % 2) * 120}>
              <article className="home-feature-card group h-full flex flex-col bg-white border border-brand-900/10">
                <div className="relative overflow-hidden w-full aspect-[16/9] max-h-[22rem] bg-brand-100">
                  <ZoomImage
                    src={area.image}
                    alt={`Área ${area.name}`}
                    title={`${area.name} — Giampaoli Business & Law`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/35 via-transparent to-transparent"></div>
                  <span className="absolute top-5 left-5 font-serif text-4xl md:text-5xl font-medium text-white/100">
                    {area.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-7">
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-ink-soft">
                    {area.name}
                  </h3>
                  <span className="mt-4 block h-px w-14 bg-brand"></span>
                  <p className="mt-5 text-sm md:text-base text-ink-charcoal font-light leading-relaxed">
                    {area.description}
                  </p>

                  {area.name === 'Legal' ? (
                    <details className="mt-6 border-y border-brand/25 py-3">
                      <summary className="cursor-pointer text-[12px] font-semibold uppercase tracking-[0.15em] text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">Ver ramas</summary>
                      <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-ink-charcoal">
                        {area.fields.map((field) => (
                          <li key={field} className="flex items-start gap-3"><span aria-hidden="true" className="text-brand">•</span>{field}</li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {area.fields.map((field) => (
                      <span
                        key={field}
                        className="text-[11.04px] tracking-[0.08em] uppercase text-ink-gray border border-brand-900/15 px-3 py-1.5 transition-colors duration-300 group-hover:border-brand/40"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                  )}

                  <p className="mt-auto pt-6 font-serif italic text-sm text-ink-charcoal">
                    {area.concepts}
                  </p>
                  <Link
                    to={`?area=${area.name.toLowerCase()}#contacto`}
                    aria-label={`Consultar por esta área: ${area.name}`}
                    className="mt-6 inline-flex w-fit max-w-full items-center gap-3 bg-brand px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    Consultar por esta área
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
