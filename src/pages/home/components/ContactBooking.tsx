import { useState } from 'react';
import { CalendarDays } from 'lucide-react';

type CalendlyWidget = {
  initPopupWidget: (options: { url: string }) => void;
};

const bookingUrl = 'https://calendly.com/giampaolibusiness/30min';
const widgetAssets = 'https://assets.calendly.com/assets/external';

function loadCalendly(): Promise<CalendlyWidget> {
  const calendlyWindow = window as Window & { Calendly?: CalendlyWidget };
  if (calendlyWindow.Calendly) return Promise.resolve(calendlyWindow.Calendly);

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${widgetAssets}/widget.js`;
    script.onload = () => {
      if (calendlyWindow.Calendly) {
        resolve(calendlyWindow.Calendly);
      } else {
        script.remove();
        reject(new Error('Calendly widget unavailable'));
      }
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Calendly widget failed to load'));
    };
    document.head.append(script);
  });
}

export default function ContactBooking() {
  const [opening, setOpening] = useState(false);
  const [failed, setFailed] = useState(false);

  async function openBooking() {
    if (opening) return;

    setOpening(true);
    setFailed(false);
    try {
      const calendly = await loadCalendly();
      calendly.initPopupWidget({ url: bookingUrl });
    } catch {
      setFailed(true);
    } finally {
      setOpening(false);
    }
  }

  return (
    <div className="contact-feature">
      <link rel="stylesheet" href={`${widgetAssets}/widget.css`} />
      <CalendarDays className="contact-feature-icon" size={36} aria-hidden="true" />
      <h3>¿Listo para dar el siguiente paso?</h3>
      <p className="contact-feature-copy">Conversá con nosotros.</p>
      <button type="button" onClick={openBooking} disabled={opening}>
        <CalendarDays size={18} aria-hidden="true" />
        <span>{opening ? 'Abriendo agenda…' : 'Agendar reunión'}</span>
        <span className="contact-feature-arrow" aria-hidden="true">→</span>
      </button>
      <p className="contact-feature-duration">
        <CalendarDays size={16} aria-hidden="true" />
        Reunión virtual · 30 minutos
      </p>
      {failed && <p role="status" className="contact-feature-status">No se pudo abrir la agenda. Intentá nuevamente.</p>}
    </div>
  );
}
