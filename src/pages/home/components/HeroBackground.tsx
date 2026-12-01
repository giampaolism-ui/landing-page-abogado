export default function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <img
        src="/images/hero-atrium.png"
        alt=""
        width={1670}
        height={942}
        fetchPriority="high"
        className="hero-camera h-full w-full object-cover object-[64%_center] lg:object-center"
      />
      <div className="absolute inset-0 bg-brand-900/65 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(38,8,13,0.78),rgba(38,8,13,0.66)_54%,transparent_86%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(38,8,13,0.52),transparent_23%,transparent_77%,rgba(38,8,13,0.82))]" />
    </div>
  );
}
