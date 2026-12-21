import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page-hero-light" style={{ textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <p className="section-label">404</p>
        <h1>Page Not Found</h1>
        <p className="lead" style={{ margin: '0 auto 2rem' }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link href="/" className="btn btn-gold">
          Return to homepage
        </Link>
      </div>
    </div>
  );
}
