import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StateRampListing from '@/components/StateRampListing';
import { countyHubs, getCountyHub } from '@/lib/hubs';
import { getCountyGuide } from '@/lib/county-guides';

export const revalidate = 86400;
type Props = { params: Promise<{ state: string; slug: string }> };
export function generateStaticParams() { return countyHubs.map(h => ({ state: h.stateSlug, slug: h.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, slug } = await params;
  const hub = getCountyHub(state, slug);
  if (!hub) notFound();
  const label = `${hub.name} County`;
  return { title: `Boat Ramps in ${label}, ${hub.state}`, description: `${hub.rampCount} public boat-ramp source records in ${label}, ${hub.state}. ${hub.freeCount} have no launch fee recorded.`, alternates: { canonical: `https://publicboatramps.com/${state}/county/${slug}` } };
}
function LinkList({ title, links }: { title: string; links: { href: string; name: string }[] }) {
  if (!links.length) return null;
  return <section style={{ marginTop: '2.5rem' }}><h2 className="section-title">{title}</h2><ul className="link-cards">{links.map(l => <li key={l.href}><Link href={l.href}>{l.name}</Link></li>)}</ul></section>;
}
export default async function CountyPage({ params }: Props) {
  const { state, slug } = await params;
  const hub = getCountyHub(state, slug);
  if (!hub) notFound();
  const guide = getCountyGuide(state, slug);
  const label = `${hub.name} County`;
  const cityCount = new Set(hub.ramps.map(r => r.city).filter(Boolean)).size;
  return <>
    <section className="page-hero" style={{ background: 'var(--navy)', color: 'var(--white)', padding: '4rem 1.5rem' }}>
      <div className="container">
        <nav className="hero-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={`/${state}`}>{hub.state}</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
        <p className="section-label" style={{ color: 'var(--gold)' }}>Public Boat Ramps</p>
        <h1 style={{ fontFamily: 'var(--font-display)' }}>Boat Ramps in {label}, {hub.state}</h1>
        <p className="lead">{hub.rampCount} public boat-ramp source records cover {label}. {hub.freeCount} have no launch fee recorded. Records cover {cityCount} cities. {hub.waterBodies.length > 0 && <>Water bodies include {hub.waterBodies.slice(0, 3).map(w => w.name).join(', ')}.</>}</p>
        <div className="hero-stats">
          {[[hub.rampCount, 'Ramp records'], [hub.freeCount, 'No launch fee recorded'], [cityCount, 'Cities covered']].map(([count, text]) => <div key={text}><div className="hs-num gold">{count}</div><div className="hs-label">{text}</div></div>)}
        </div>
      </div>
    </section>
    {guide && (
      <section style={{ padding: '3.5rem 1.5rem', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <p className="section-label">Before You Tow</p>
          <h2 className="section-title">{label} Ramp Fees, Parking and Local Notes</h2>
          <p style={{ lineHeight: 1.7, color: '#445', marginTop: '1rem' }}>{guide.intro}</p>
          <ul style={{ lineHeight: 1.7, color: '#445', paddingLeft: '1.25rem', marginTop: '1rem' }}>
            {guide.notes.map(n => <li key={n.slice(0, 32)} style={{ marginBottom: '0.75rem' }}>{n}</li>)}
          </ul>
          <p style={{ lineHeight: 1.7, color: '#445', marginTop: '1.5rem', fontSize: '0.95rem' }}>
            Sources checked {guide.checked}: {guide.sources.map((s, i) => <span key={s.label}>{i > 0 && '; '}{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : s.label}</span>)}. Fees and rules change; confirm with the managing agency before you tow.
          </p>
        </div>
      </section>
    )}
    <section style={{ padding: '3.5rem 1.5rem', background: 'var(--canvas)' }}><div className="container">
      <p className="section-label">Full Directory</p><h2 className="section-title">Ramp records in {label}</h2>
      <StateRampListing ramps={hub.ramps} stateSlug={state} />
      {state === 'florida' && slug === 'levy' && (
        <section aria-labelledby="levy-sponsor-panel" style={{ marginTop: '3rem', background: 'var(--navy)', color: 'var(--white)', border: '1px solid rgba(201,168,76,0.45)', borderRadius: '12px', padding: '2.5rem 2rem', textAlign: 'center' }}>
          <p className="section-label" style={{ color: 'var(--gold-light)', marginBottom: '0.5rem' }}>Sponsor Invitation</p>
          <h2 id="levy-sponsor-panel" style={{ fontFamily: 'var(--font-display)', margin: '0 0 1.25rem', color: 'var(--white)' }}>Run a marine business in Levy County?</h2>
          <Link href="/advertise#partner-options" className="btn btn-gold">View partner options</Link>
        </section>
      )}
      <LinkList title={`Cities in ${label}`} links={hub.cities.map(c => ({ href: `/${state}/city/${c.citySlug}`, name: `${c.name} (${c.count})` }))} />
      <LinkList title={`Water bodies in ${label}`} links={hub.waterBodies.map(w => ({ href: `/${state}/water-body/${w.slug}`, name: `${w.name} (${w.count})` }))} />
      <p style={{ marginTop: '2rem' }}><Link href={`/${state}`}>All {hub.state} boat ramps</Link></p>
    </div></section>
  </>;
}
