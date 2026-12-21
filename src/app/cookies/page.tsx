import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'The cookies Public Boat Ramps Directory actually uses, and how to control them.',
  alternates: { canonical: 'https://publicboatramps.com/cookies' },
};

const heading = { fontSize: '1.3rem', marginTop: '2rem', marginBottom: '0.5rem', color: 'var(--navy)' };
const cell = { border: '1px solid rgba(10,22,40,0.15)', padding: '0.6rem 0.8rem', textAlign: 'left' as const, verticalAlign: 'top' as const };

export default function CookiesPage() {
  return (
    <article className="prose-page" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem 5rem', lineHeight: 1.8 }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--navy)' }}>Cookie Policy</h1>
      <p><strong>Last updated: December 1, 2026</strong></p>

      <p style={{ marginTop: '1rem' }}>
        Cookies are small text files a website stores in your browser. This page lists only the cookies
        this site actually uses. It sits alongside our <a href="/privacy">Privacy Policy</a> and{' '}
        <a href="/disclosure">Disclosure</a>.
      </p>

      <h2 style={heading}>The short version</h2>
      <p>
        Public Boat Ramps Directory sets no cookies of its own and serves no advertising, so there are no
        advertising or cross-site tracking cookies. The only cookies that can appear in your browser come
        from Google Analytics, and only after you accept analytics through the Privacy choices control.
        If you decline, or never choose, Google Analytics never loads and sets nothing.
      </p>

      <h2 style={heading}>Cookies that may be set</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', marginTop: '1rem', fontSize: '0.95rem' }}>
          <thead>
            <tr>
              <th style={cell}>Cookie</th>
              <th style={cell}>Provider</th>
              <th style={cell}>Purpose</th>
              <th style={cell}>Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>_ga</td>
              <td style={cell}>Google Analytics (GA4)</td>
              <td style={cell}>Distinguishes one visitor from another so page views can be counted in aggregate. Set only after you accept analytics.</td>
              <td style={cell}>Up to 2 years</td>
            </tr>
            <tr>
              <td style={cell}>_ga_* (a suffix follows the underscore)</td>
              <td style={cell}>Google Analytics (GA4)</td>
              <td style={cell}>Keeps session state for the analytics property. Set only after you accept analytics.</td>
              <td style={cell}>Up to 2 years</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: '1rem' }}>
        Advertising features, ad personalization, and Google signals are off in our analytics
        configuration, so Google Analytics does not set advertising cookies here. The site&apos;s AdSense
        account identifier and ads.txt file are published for ownership verification only; no ads are
        served and no advertising cookies are set.
      </p>

      <h2 style={heading}>How consent works</h2>
      <p>
        We use Google Consent Mode with analytics storage denied by default. Your choice is stored in your
        browser&apos;s local storage on your own device, under the key
        publicboatramps:analytics-consent. That is browser storage, not a cookie, and it is never sent to
        us as a cookie. Global Privacy Control and Do Not Track signals are treated as a decline. If you
        withdraw consent, further collection stops and the _ga cookies we are able to clear are deleted.
      </p>

      <h2 style={heading}>How to manage cookies</h2>
      <p>
        Use the Privacy choices control shown on every page to accept or decline analytics at any time.
        You can also block or delete cookies in your browser settings, and Google offers an Analytics
        opt-out browser add-on. Blocking cookies does not limit any part of this directory.
      </p>

      <h2 style={heading}>Hosting records</h2>
      <p>
        The site is hosted by Vercel, which processes routine request data such as IP address and browser
        information to deliver and protect the site, as described in the Privacy Policy. That processing is
        server-side logging, not cookies set by this site.
      </p>

      <h2 style={heading}>Changes and contact</h2>
      <p>
        If the cookies this site uses ever change, this page will be updated and the date above will move.
        Questions about cookies can be sent to privacy@publicboatramps.com.
      </p>
    </article>
  );
}
