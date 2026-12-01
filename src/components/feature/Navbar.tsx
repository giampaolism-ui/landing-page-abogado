import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Nosotros', href: '#firma' },
  { label: 'Segmentos', href: '#a-quienes' },
  { label: 'Áreas de expertise', href: '#areas' },
];

const modalidadLinks = [
  { label: 'Vinculación', href: '#vinculacion' },
  { label: 'Prestación', href: '#prestacion' },
  { label: 'Contratación', href: '#modalidades' },
];

function ModalidadesMenu({ isHome, onSelect }: { isHome: boolean; onSelect?: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setExpanded(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [expanded]);

  return (
    <div
      ref={menuRef}
      className="relative border-b border-white/10 xl:border-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && expanded) {
          setExpanded(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center justify-between gap-2 py-3 text-sm font-medium uppercase tracking-[0.15em] text-white xl:py-2 xl:text-[12px] xl:tracking-[0.22em]"
      >
        Modalidades
        <i className={expanded ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} aria-hidden="true" />
      </button>
      {expanded && (
        <ul className="mb-2 divide-y divide-white/75 bg-white/50 px-3 backdrop-blur-lg xl:absolute xl:left-0 xl:top-full xl:z-10 xl:mb-0 xl:min-w-48 xl:rounded-lg xl:shadow-lg">
          {modalidadLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={isHome ? href : `/${href}`}
                onClick={() => {
                  setExpanded(false);
                  onSelect?.();
                }}
                className="block rounded px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-white/25 focus-visible:bg-white/25"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';
  const transparent = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        footerVisible
          ? 'pointer-events-none -translate-y-full opacity-0'
          : transparent
            ? 'border-b border-transparent bg-transparent py-6'
            : 'border-b border-white/10 bg-black/25 py-3 backdrop-blur-xl'
      }`}
    >
      <div className="site-container">
        <div className="flex items-center justify-between">
          <a
            href={isHome ? "#inicio" : "/#inicio"}
            className="group flex items-center gap-3 leading-none"
            aria-label="Giampaoli Business and Law"
          >
            <img
              src="/images/logo-gbl-marco-blanco.webp"
              alt="Logo Giampaoli Business & Law"
              className="h-9 w-9 object-contain transition-transform duration-500 md:h-11 md:w-11 group-hover:scale-[1.04]"
            />
            <img
              src="/images/nombre-logo-gbl.webp"
              alt="Giampaoli Business & Law"
              className="h-6 w-auto object-contain transition-transform duration-500 md:h-8 group-hover:scale-[1.02]"
            />
          </a>

          <nav className="hidden items-center gap-8 xl:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={isHome ? link.href : `/${link.href}`}
                className="link-underline text-[12px] font-medium uppercase tracking-[0.22em] text-white/100 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <ModalidadesMenu isHome={isHome} />
            <Link
              to={{ pathname: '/', search: '', hash: '#contacto' }}
              className="btn-heartbeat inline-flex items-center gap-2 whitespace-nowrap bg-white px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-brand transition-all duration-300 hover:bg-white/90"
            >
              Conversemos
              <i className="ri-chat-3-line text-base"></i>
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center text-white transition-colors duration-300 xl:hidden"
          >
            <i className={`text-2xl ${open ? 'ri-close-line' : 'ri-menu-3-line'}`}></i>
          </button>
        </div>
      </div>

      <div
        inert={!open}
        className={`transition-all duration-500 xl:hidden ${
          open ? 'max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-black/40 backdrop-blur-xl' : 'max-h-0 overflow-hidden'
        }`}
      >
        <nav className="site-container flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={isHome ? link.href : `/${link.href}`}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-3 text-sm font-medium uppercase tracking-[0.15em] text-white/100 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <ModalidadesMenu isHome={isHome} onSelect={() => setOpen(false)} />
          <Link
            to={{ pathname: '/', search: '', hash: '#contacto' }}
            onClick={() => setOpen(false)}
            className="btn-heartbeat mt-3 inline-flex items-center justify-center gap-2 bg-white py-4 text-center text-sm font-semibold uppercase tracking-[0.15em] text-brand transition-colors hover:bg-white/90"
          >
            Conversemos
            <i className="ri-chat-3-line text-base"></i>
          </Link>
        </nav>
      </div>
    </header>
  );
}
