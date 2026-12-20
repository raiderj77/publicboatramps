// Site-side fee corrections, keyed by ramp slug.
//
// The FWC source records in src/data/locations.json are the directory's
// snapshot of record and are NOT edited by these entries. A correction only
// overrides the fee presentation on the named ramp's own listing page, where
// the managing agency's current published rule supersedes the older source
// snapshot. Everything else on the page still renders from the source record.

export type FeeCorrection = {
  /** Short label for the quick-facts chip. */
  chip: string;
  /** Fee sentence used in the search/share description. */
  metaBit: string;
  /** Replacement rows for the fee table. */
  feeRows: [string, string][];
  /** Note printed under the fee table. */
  note: string;
  /** Optional source page linked visibly under the fee table note. */
  sourceUrl?: string;
  /** Link text for sourceUrl. */
  sourceLabel?: string;
  /** Exact stale fee sentence inside the source description, replaced at render. */
  descriptionFrom: string;
  /** Corrected parking wording that replaces it. */
  descriptionTo: string;
};

// Palm Beach County, verified on the county's own Boat Trailer Parking
// Permit page (discover.pbc.gov/parks/Amenities/Boat-trailer-parking-permit.aspx),
// checked December 19, 2026: the Daily Boat Trailer Parking Permit rose to
// $15.00 (plus tax) effective October 1, 2025, and the Annual Decal to
// $50.00 (plus tax). The charge is a parking permit for county saltwater
// boat ramp parking, sold at kiosks in the ramp lots; the county does not
// charge a launch fee. The kiosks take credit cards only, and the county
// page states that card payments incur a 3.0% service fee assessed and
// collected by the card processor (also effective October 1, 2025). The FWC snapshot still shows the older $10 figure
// worded as a launch fee.
const PALM_BEACH_COUNTY: FeeCorrection = {
  chip: '$15 + tax daily boat-trailer parking',
  metaBit: 'Daily boat-trailer parking permit $15 plus tax.',
  feeRows: [
    ['County parking permit required', 'Yes'],
    ['Daily boat-trailer parking', '$15 plus tax'],
    ['Annual parking decal', '$50 plus tax'],
    ['Daily permits sold', 'Card-only kiosk in the ramp parking lot'],
    ['Card payments', '3% processor fee on card payments'],
  ],
  note: 'Current Palm Beach County parking permit rates, checked December 19, 2026 on the county permit page. The county charges for boat-trailer parking, not for launching; the FWC source record for this ramp predates the county rate change.',
  sourceUrl:
    'https://discover.pbc.gov/parks/Amenities/Boat-trailer-parking-permit.aspx',
  sourceLabel: 'Palm Beach County boat trailer parking permit rules',
  descriptionFrom:
    'The source record marks a launch fee as required ($10.00); the recorded collection method is parking meter.',
  descriptionTo:
    'Palm Beach County charges for boat-trailer parking at this ramp, not for launching: a daily boat-trailer parking permit costs $15 plus tax and an annual decal costs $50 plus tax, with daily permits sold at the parking lot kiosk.',
};

export const feeCorrections: Record<string, FeeCorrection> = {
  'jim-barry-light-harbor-park-west-palm-beach': PALM_BEACH_COUNTY,
  'phil-foster-park-boat-ramp-west-palm-beach': PALM_BEACH_COUNTY,
};

export function getFeeCorrection(slug: string): FeeCorrection | undefined {
  return feeCorrections[slug];
}
