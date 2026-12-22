# Content calendar

_Plan: one entry every Tuesday, alternating case study and tool where possible. Machine-readable copy: `content/calendar.json` (the automation reads that file)._

**Release:** each entry is one pull request on `entry/<slug>`. Once reviewed, label it `publish:YYYY-MM-DD`; `scheduled-publish.yml` merges it at 07:00 UTC that day if checks pass and it has no `hold` label, then deploys and opens the social-drafts issue. Draft about a week ahead and keep two weeks of drafts in hand.

**Every entry must pass** the verification checklist in `docs/CONTENT-PLAN.md` (official source, sourced facts, licence, links, CC-only photo with credit, clean build). Names below are candidates; the drafting step confirms each exists and is well documented, and swaps in a reserve if not.

**Reserve list:** Norfolk, Minneapolis, Hamburg, Dar es Salaam, Buenos Aires, Jakarta follow-up, Rotterdam follow-up (cases); Tree-planting toolkits, urban heat sensor networks (tools).

## Schedule (January to June 2027)

_Rescheduled 2026-12-22: the seven entries due 10 Nov to 22 Dec were never drafted and moved into this run, after the two Urban ReLeaf drafts._

| Publish date | Type | Entry | Angle | Region / category | Notes |
|---|---|---|---|---|---|
| 2027-01-05 | Tool | Urban ReLeaf Toolkit | Free guide for cities on using citizen science for heat, air quality and green-space access | green | PR #30 |
| 2027-01-12 | Case study | Athens: Urban ReLeaf | Testing every building against the 3-30-300 rule with canopy maps and citizen tree data | Europe | PR #31 |
| 2027-01-19 | Case study | Stuttgart | Cold-air ventilation corridors written into the city's zoning | Europe | PR #34 |
| 2027-01-26 | Tool | NWS HeatRisk | Seven-day heat-health risk forecast for the contiguous US (replaces the CDC Heat and Health Tracker, unmaintained since 2025) | heat | PR #35 |
| 2027-02-02 | Case study | Chennai | Restoring lakes and wetlands after the 2015 floods | Asia |  |
| 2027-02-09 | Tool | World Bank Climate Change Knowledge Portal | Country and sub-national climate data and projections | data |  |
| 2027-02-16 | Case study | Sydney | Cooling the west: urban heat and the Greener Places strategy | Oceania |  |
| 2027-02-23 | Tool | HEC-RAS | Free US Army Corps of Engineers river-hydraulics model | flood |  |
| 2027-03-02 | Case study | Quito | FONAG water fund protecting the city's watersheds | South America |  |
| 2027-03-09 | Tool | ICLEI ClearPath | GHG inventory and climate-action planning for local governments | planning | Check it is free for any city, not only ICLEI members, before drafting |
| 2027-03-16 | Case study | Nairobi | Riparian restoration and the Nairobi River regeneration | Africa |  |
| 2027-03-23 | Tool | EPA CREAT | Climate-resilience risk assessment for water utilities | planning |  |
| 2027-03-30 | Case study | Curitiba | Flood-control parks and the BRT city | South America |  |
| 2027-04-06 | Tool | Google Earth Engine | Planetary-scale satellite analysis for land-surface temperature and land cover | data | Check licence terms: free for non-commercial use only |
| 2027-04-13 | Case study | Glasgow | Climate-ready Clyde and the Metropolitan Glasgow Strategic Drainage Partnership | Europe |  |
| 2027-04-20 | Tool | Climate Mapping for Resilience and Adaptation (CMRA) | US hazard-exposure portal for communities | data |  |
| 2027-04-27 | Case study | Freiburg | Vauban and the solar-and-green district model | Europe |  |
| 2027-05-04 | Tool | EPA Green Infrastructure Wizard (GIWiz) | Curated green-infrastructure tools and resources | green |  |
| 2027-05-11 | Case study | Surat | End-to-end flood early-warning after the 2006 floods | Asia |  |
| 2027-05-18 | Tool | NASA ECOSTRESS | Satellite land-surface temperature for urban heat mapping | heat |  |
| 2027-05-25 | Case study | Portland | Green streets and the grey-to-green stormwater shift | North America |  |
| 2027-06-01 | Tool | INFORM Risk Index | Global open risk index for crises and disasters | data |  |
| 2027-06-08 | Case study | Wellington | Managed retreat and a climate-resilient waterfront | Oceania |  |
| 2027-06-15 | Tool | OpenStreetMap-based accessibility analysis | Walkability and green-space access analysis from OSM | planning |  |
| 2027-06-22 | Tool | Sentinel-2 / Copernicus Browser | Free satellite imagery browser for monitoring urban change | data |  |

## Monthly routine

| When | What |
|---|---|
| Week before month start | Review next month's four entries; swap any that fail the existence check |
| Wednesday, a week ahead | Draft the entry (`/draft-next-entry`) and open its pull request |
| By Monday | You review the PR (facts, tone, photo) and add the `publish:YYYY-MM-DD` label |
| Tuesday 07:00 UTC | `scheduled-publish.yml` merges and deploys; social drafts issue opens; posts go out |
| Last Friday of month | Check analytics, Search Console and the link-check issue; adjust next month |
