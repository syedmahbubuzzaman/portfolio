import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import { BASE, sectionUrl } from '../utils/paths';

export default function NotFoundPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="shell not-found">
        <p className="meta">404 — no such file or directory</p>
        <h1>This page is not in the archive.</h1>
        <div className="actions">
          <a className="button button--solid" href={BASE}>Go home</a>
          <a className="button" href={sectionUrl('projects')}>Browse projects</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
