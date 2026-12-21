import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclosure',
  description: 'Where Public Boat Ramps Directory listings come from, how accurate they are, and the site\'s commercial relationships.',
  alternates: { canonical: 'https://publicboatramps.com/disclosure' },
};

const heading = { fontSize: '1.3rem', marginTop: '2rem', marginBottom: '0.5rem', color: 'var(--navy)' };

export default function DisclosurePage() {
  return (
    <article className="prose-page" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem 5rem', lineHeight: 1.8 }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--navy)' }}>Disclosure</h1>
      <p><strong>Last updated: December 1, 2026</strong></p>

      <p style={{ marginTop: '1rem' }}>
        This page explains where the listings on Public Boat Ramps Directory come from, how far you should
        rely on them, and how the site makes money. It sits alongside our{' '}
        <a href="/privacy">Privacy Policy</a>, <a href="/terms">Terms of Service</a>, and{' '}
        <a href="/cookies">Cookie Policy</a>.
      </p>

      <h2 style={heading}>Where the listings come from</h2>
      <p>
        Ramp records come from public agency and community records, not from our own field surveys. The
        sources are the USGS Boat Ramp Locations dataset (CC0 1.0), the Florida Fish and Wildlife
        Conservation Commission (FWC) Florida Boat Ramp Inventory, published by FWC-FWRI as public-domain
        source data, and OpenStreetMap contributors (ODbL). Each ramp page carries attribution for the
        record it shows. Editorial pages on this site name a specific ramp or park only when it appears in
        the FWC record set for that county or on the managing agency&apos;s own pages.
      </p>

      <h2 style={heading}>Accuracy and limits</h2>
      <p>
        Public records can be out of date. Ramps close for maintenance, low water, storms, and seasonal
        restrictions, and fees, hours, parking, and amenities change without notice to us. A listing here is
        a starting point for planning, not a promise that a ramp is open or that conditions match the
        record. FWC source metadata states that its dataset is not for navigation. Always confirm access,
        fees, and current conditions with the managing agency before you travel or launch.
      </p>

      <h2 style={heading}>No affiliation with agencies or ramps</h2>
      <p>
        Public Boat Ramps Directory is an independent website. It is not affiliated with, endorsed by, or
        operated by USGS, FWC, OpenStreetMap, any state or local agency, or any ramp, marina, or facility
        listed here. Agency and facility names are used only to identify the source of a record and the
        operator of a location.
      </p>

      <h2 style={heading}>Corrections</h2>
      <p>
        If a record looks wrong, tell us through the <a href="/contact">contact page</a> and we will review
        it against the source record or the managing agency&apos;s own pages. Facility operators can also{' '}
        <a href="/claim">claim their profile</a> to flag corrections.
      </p>

      <h2 style={heading}>Advertising and paid placements</h2>
      <p>
        The site offers paid partner placements to local marine businesses, such as repair shops, marinas,
        bait and tackle stores, charters, rentals, and towing services, through the{' '}
        <a href="/advertise">Advertise page</a>. Paid placements are business profiles reviewed by hand
        before they appear. Payment buys the placement only: it does not change any public ramp record,
        and it does not buy a ranking or a recommendation in our editorial content.
      </p>

      <h2 style={heading}>Affiliate links and ads</h2>
      <p>
        This site does not currently publish affiliate links and does not earn commissions when you buy
        products or services elsewhere. No advertisements are currently served on the site. A Google
        AdSense account identifier and an ads.txt file are published for ownership verification only, as
        described in the Privacy Policy. If affiliate links or served ads are ever introduced, this page
        will be updated first and the links or placements will be labeled.
      </p>

      <h2 style={heading}>Questions</h2>
      <p>
        Questions about this disclosure can be sent through the <a href="/contact">contact page</a>.
      </p>
    </article>
  );
}
