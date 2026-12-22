// County-level fee, parking and local notes for hub pages.
// Content lives in src/data/county_guides.json, keyed by "<stateSlug>/<countySlug>".
// Every entry is written from the managing agencies' own published pages plus this
// directory's source records, and carries the date it was checked.
import guides from '@/data/county_guides.json';
import { LEVY_FEE_SOURCES } from './fee-corrections';

export type CountyGuideSource = { label: string; url?: string };
export type CountyGuide = {
  county: string;
  checked: string;
  intro: string;
  notes: string[];
  sources: CountyGuideSource[];
};

const guideMap = guides as Record<string, CountyGuide>;

export function getCountyGuide(stateSlug: string, countySlug: string): CountyGuide | null {
  const guide = guideMap[`${stateSlug}/${countySlug}`];
  if (!guide) return null;
  if (stateSlug !== 'florida' || countySlug !== 'levy') return guide;

  return {
    ...guide,
    checked: 'December 21, 2026',
    notes: [
      'At the City of Cedar Key marina, the daily launch pass is $20 cash or $21 by card at the marina kiosk. This applies to the Basin Side and Gulf Side marina ramps, not county-operated Cedar Key No. 4. The FWC records list 45 trailer spaces at each city ramp.',
      'The Town of Yankeetown posts $10 per launch at Yacht Basin Park. Old Florida RV Resort & Yacht Club, at 6621 Riverside Drive (listed as B’s Marina & Campground in the FWC inventory), posts $10 per use, sunrise to sunset daily, with payment at the office or store before launching. These are different ramps.',
      'The FWC inventory lists no launch fee at 14 of the 23 records and a fee at 9. These are snapshot fields: no fee recorded does not guarantee a free launch. Check each ramp’s manager for the current charge before towing.',
      ...guide.notes.slice(2),
    ],
    sources: [
      { label: 'City of Cedar Key marina launch passes', url: LEVY_FEE_SOURCES.cedarKey },
      { label: 'Town of Yankeetown Yacht Basin ramp fees', url: LEVY_FEE_SOURCES.yachtBasin },
      { label: 'Old Florida RV Resort & Yacht Club ramp hours and fee', url: LEVY_FEE_SOURCES.riverside },
      ...guide.sources,
    ],
  };
}
