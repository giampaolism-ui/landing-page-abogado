import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'article';
  sequenceIndex?: number;
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Element = 'div',
  sequenceIndex,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const transitionDelay = sequenceIndex === undefined ? delay : sequenceIndex * 300;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (sequenceIndex !== undefined) {
            setVisible(entry.isIntersecting);
          } else if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: sequenceIndex === undefined ? '0px 0px -40px 0px' : '0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sequenceIndex]);

  return (
    <Element
      ref={(element) => { ref.current = element; }}
      className={`reveal ${sequenceIndex === undefined ? '' : 'reveal-sequence'} ${visible ? 'is-visible' : ''} ${className}`}
      style={transitionDelay ? { transitionDelay: `${transitionDelay}ms` } : undefined}
    >
      {children}
    </Element>
  );
}
