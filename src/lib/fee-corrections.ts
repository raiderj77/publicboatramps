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
  /** Hours posted by the operator when they supersede the snapshot. */
  postedHours?: string;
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


// Brevard County, verified on the county Long Point Park page
// (brevardfl.gov/ParksAndRecreation/Campgrounds/LongPointPark), checked
// December 19, 2026: the county posts a $6.02 daily launch fee and a
// $74.96 annual launch pass, and lists a separate parking pass at $4.81
// per day for non-campers. The ramp lot
// is day-use only: trailers cannot stay overnight. The FWC snapshot
// still shows the older $3.18 figure. Nothing here states dock status;
// the note tells readers to confirm access with the county first.
const LONG_POINT: FeeCorrection = {
  chip: '$6.02 daily launch fee',
  metaBit: 'Launch fee $6.02 per day, posted by Brevard County.',
  feeRows: [
    ['Launch fee', '$6.02 per day'],
    ['Annual launch pass', '$74.96'],
    ['Parking pass (non-camper day parking)', '$4.81 per day'],
    ['Overnight trailer parking', 'Not allowed; day-use only'],
  ],
  note: 'Current Brevard County posted rates, checked December 19, 2026 on the county Long Point Park page. The county charges the launch fee above and lists the parking pass separately; the FWC source record for this ramp shows an older $3.18 figure. Confirm ramp and dock access before towing with Brevard County South Area Parks Operations at 321-255-4400.',
  sourceUrl:
    'https://www.brevardfl.gov/ParksAndRecreation/Campgrounds/LongPointPark',
  sourceLabel: 'Brevard County, Long Point Park fees and ramp rules',
  descriptionFrom:
    'The source record marks a launch fee as required ($3.18); the recorded collection method is attendant.',
  descriptionTo:
    'Brevard County posts a $6.02 daily launch fee at this ramp (annual launch pass $74.96) and lists a separate parking pass; the ramp lot is day-use only and trailers cannot stay overnight.',
};

export const LEVY_FEE_SOURCES = {
  cedarKey: 'https://www.cityofcedarkey.org/353/Marina-Launch-Passes',
  yachtBasin: 'https://www.yankeetownfl.org/?DE=8BA53EE1-F2D8-4511-9A85-18792DE9C3E1&SEC=5D4F5275-C404-4F83-8F1C-5216B4213117',
  riverside: 'https://yankeetowncampground.com/deep-water-boat-ramp/',
};

const CEDAR_KEY_MARINA: FeeCorrection = {
  chip: '$20 cash or $21 by card per day',
  metaBit: 'The City of Cedar Key posts a $20 cash or $21 card daily launch pass.',
  feeRows: [
    ['City daily launch pass', '$20 cash or $21 by card'],
    ['Buy at', 'Marina kiosk by the restrooms at the end of Dock Street'],
  ],
  note: 'City of Cedar Key rates checked December 21, 2026. The older FWC inventory recorded $15 at this ramp. These city marina rules do not establish the fee at county-operated Cedar Key No. 4.',
  sourceUrl: LEVY_FEE_SOURCES.cedarKey,
  sourceLabel: 'City of Cedar Key marina launch passes',
  descriptionFrom: 'The source record marks a launch fee as required ($15.00); the recorded collection method is parking meter.',
  descriptionTo: 'The City of Cedar Key posts a $20 cash or $21 card daily launch pass, available at the marina kiosk.',
};

const YANKEETOWN_YACHT_BASIN: FeeCorrection = {
  chip: '$10 per launch',
  metaBit: 'The Town of Yankeetown posts a $10 fee per launch.',
  feeRows: [['Town daily fee', '$10 per launch']],
  note: 'Town of Yankeetown rates checked December 21, 2026. The older FWC inventory recorded $5 at this ramp.',
  sourceUrl: LEVY_FEE_SOURCES.yachtBasin,
  sourceLabel: 'Town of Yankeetown Yacht Basin ramp fees',
  descriptionFrom: 'The source record marks a launch fee as required ($5.00).',
  descriptionTo: 'The Town of Yankeetown posts a $10 fee per launch at Yacht Basin Park.',
};

// The FWC entry and the operator identify the concrete public ramp at the
// same 6621 Riverside Drive property. Keep the FWC name and slug intact.
const RIVERSIDE_MARINA: FeeCorrection = {
  chip: '$10 per launch',
  postedHours: 'Sunrise to sunset daily',
  metaBit: 'Old Florida RV Resort & Yacht Club posts $10 per launch.',
  feeRows: [
    ['Operator launch fee', '$10 per use'],
    ['Pay at', 'Office or store before launching'],
  ],
  note: 'Old Florida RV Resort & Yacht Club rates and hours checked December 21, 2026. The older FWC inventory identifies the ramp as B’s Marina & Campground and recorded $3, a drop box, and 24-hour access. Use the operator’s posted hours and payment instructions instead.',
  sourceUrl: LEVY_FEE_SOURCES.riverside,
  sourceLabel: 'Old Florida RV Resort & Yacht Club ramp hours and fee',
  descriptionFrom: 'The source record marks a launch fee as required ($3.00); the recorded collection method is drop box.',
  descriptionTo: 'The operator at 6621 Riverside Drive, Old Florida RV Resort & Yacht Club, posts $10 per use, payable at the office or store before launching.',
};

export const feeCorrections: Record<string, FeeCorrection> = {
  'jim-barry-light-harbor-park-west-palm-beach': PALM_BEACH_COUNTY,
  'phil-foster-park-boat-ramp-west-palm-beach': PALM_BEACH_COUNTY,
  'long-point-park-campground-melbourne-beach': LONG_POINT,
  'cedar-key-marina-basin-side-boat-ramp-cedar-key': CEDAR_KEY_MARINA,
  'cedar-key-marina-gulf-side-boat-ramp-cedar-key': CEDAR_KEY_MARINA,
  'yankeetown-yacht-basin-park-yankeetown': YANKEETOWN_YACHT_BASIN,
  'b-s-marina-campground-yankeetown': RIVERSIDE_MARINA,
};

export function getFeeCorrection(slug: string): FeeCorrection | undefined {
  return feeCorrections[slug];
}
