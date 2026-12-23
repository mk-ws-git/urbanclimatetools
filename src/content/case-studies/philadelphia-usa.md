---
city: "Philadelphia"
country: "United States"
continent: "North America"
lat: 39.9526
lng: -75.1652
title: "Betting on Green over Concrete: Philadelphia's Green City, Clean Waters"
tagline: "Philadelphia chose green stormwater infrastructure over bigger pipes to cut combined-sewer overflows into its rivers"
themes: [flood, green, planning]
toolsUsed: ["stormwater-calculator", "i-tree", "georgetown-gi-toolkit"]
population: "1.6 million"
year: 2011
impact: "A 25-year, ~US$2.4B programme targeting roughly 10,000 'greened acres' and an 85% cut in combined-sewer-overflow volume by 2036; early (2016) runoff-reduction milestones were surpassed"
statValue: "85%"
statLabel: "targeted cut in sewer-overflow volume by 2036"
featured: false
image: "/images/cities/philadelphia.jpg"
imageAlt: "Philadelphia Skyline from ​Schuylkill River"
imageCredit: "Photo: 颐园居, CC BY-SA 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Philadelphia_skyline_20240528_%28cropped%29.jpg"
published: "2026-10-29"
diagram:
  title: Keeping rain out of the sewers
  intro: Philadelphia’s combined sewers carry rain and sewage together, so heavy rain overflows into the rivers.
  states:
  - id: before
    label: Sewer Overflow
    kind: problem
    status: Combined sewers
    caption: Heavy rain triggers overflows that send untreated flows into the Schuylkill and Delaware rivers.
    show:
    - rain
    - pipe
    - sewer-overflow
    - river
    - asphalt
    labels:
    - at: water
      text: Untreated overflow
    spots:
    - at: pipe
      title: One pipe for both
      text: Stormwater and sewage share the same pipes.
    - at: far
      title: The grey option
      text: Much larger storage tunnels would have cost far more and done nothing else for the city.
  - id: after
    label: Green City
    kind: chosen
    status: Green City, Clean Waters, 2011
    figure: 85%
    caption: targeted cut in sewer-overflow volume by 2036, using rain gardens, tree trenches, porous paving and green roofs.
    show:
    - rain
    - pipe
    - green-roof
    - rain-garden
    - street-trees
    - river
    labels:
    - at: water
      text: Cleaner river
      tone: water
    spots:
    - at: verge
      title: Greened acres
      text: Progress counts acres whose first inch of runoff is managed. The 2016 targets were surpassed.
    - at: roof
      title: Green roofs
      text: Part of a mix of thousands of small green installations.
    - at: street
      title: Decades of upkeep
      text: Every small asset has to be inspected and maintained.
---

## Background

Like many older US cities, Philadelphia has a combined sewer system: stormwater and sewage share the same pipes, so heavy rain triggers combined-sewer overflows (CSOs) that discharge untreated flows into the Schuylkill and Delaware rivers. The conventional fix — vastly larger storage tunnels — would have cost far more and done nothing else for the city.

## The intervention

In 2011 Philadelphia Water entered a 25-year agreement, **Green City, Clean Waters**, choosing **green stormwater infrastructure** — rain gardens, bioswales, tree trenches, permeable paving and green roofs — as the primary tool to keep rain out of the sewers in the first place. Progress is measured in **"greened acres"** (an acre of impervious surface whose first inch of runoff is managed), with binding five-year milestones rising to roughly **10,000 greened acres** and an **85% reduction in CSO volume by 2036**. Total investment is estimated at about **US$2.4 billion** over 25 years.

## Results

- The city **surpassed its first five-year (2016) targets** for runoff and overflow reduction.
- Thousands of distributed green infrastructure installations across streets, schools and parks, maintained as a citywide asset network.
- Co-benefits beyond water: cooler, greener streets, habitat and neighbourhood amenity — the reason green was chosen over a single large grey tunnel.

## Lessons

Philadelphia is the reference case that distributed green infrastructure can be a primary stormwater strategy at city scale, not just a demonstration. The trade-off is operational: thousands of small assets must be inspected and maintained for decades, and verifying "greened acres" against overflow reduction requires sustained monitoring.

## Sources

- [Philadelphia Water — 15 years of Green City, Clean Waters](https://water.phila.gov/drops/15-years-of-green-city-clean-waters/)
- [ASLA Climate & Biodiversity — Green City, Clean Waters](https://climate.asla.org/GreenCityCleanWaters.html)
