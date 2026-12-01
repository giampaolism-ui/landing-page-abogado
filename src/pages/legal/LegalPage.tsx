import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import privacy from '@/content/legal/privacy';
import cookies from '@/content/legal/cookies';
import terms from '@/content/legal/terms';
import './legal.css';

const documents = {
  privacy: { path: '/privacidad', title: 'legalPrivacy', content: privacy, description: 'Política de privacidad y tratamiento de datos personales de Giampaoli: Business & Law.' },
  cookies: { path: '/cookies', title: 'legalCookies', content: cookies, description: 'Información sobre cookies y tecnologías similares en el sitio de Giampaoli: Business & Law.' },
  terms: { path: '/terminos-de-uso', title: 'legalTerms', content: terms, description: 'Términos y condiciones de uso del sitio web de Giampaoli: Business & Law.' },
} as const;

type DocumentId = keyof typeof documents;

export default function LegalPage({ documentId }: { documentId: DocumentId }) {
  const { t } = useTranslation();
  const documentData = documents[documentId];

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;
    document.title = `${t(documentData.title)} | Giampaoli: Business & Law`;
    if (description) description.content = documentData.description;
    if (canonical) canonical.href = `https://giampaoli.ar${documentData.path}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
      if (canonical && previousCanonical !== undefined) canonical.href = previousCanonical;
    };
  }, [documentData, t]);

  return <LegalPageLayout title={t(documentData.title)} documentId={documentId}>
    <div lang="es" className="legal-copy">
      <p>{documentData.content[0]}</p>
      {documentData.content.slice(1).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </div>
  </LegalPageLayout>;
}

function LegalPageLayout({ title, documentId, children }: { title: string; documentId: DocumentId; children: React.ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="legal-page">
      <Navbar />
      <main className="legal-main">
        <div className="legal-container">
          <nav className="legal-breadcrumb" aria-label="Ruta de navegación">
            <Link to="/">{t('legalHome')}</Link><span aria-hidden="true"> / </span>
            <span>{t('legalInformation')}</span><span aria-hidden="true"> / </span><span aria-current="page">{title}</span>
          </nav>
          <header className="legal-header">
            <div className="legal-accent" />
            <p className="legal-eyebrow">{t('legalInformation')}</p>
            <h1>{title}</h1>
          </header>
          <article>{children}</article>
          <nav className="legal-related" aria-label={t('legalOther')}>
            <h2>{t('legalOther')}</h2>
            <ul>{(Object.keys(documents) as DocumentId[]).filter(id => id !== documentId).map(id => (
              <li key={id}><Link to={documents[id].path}>{t(documents[id].title)}</Link></li>
            ))}</ul>
            <Link className="legal-back" to="/">{t('legalBack')}</Link>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
