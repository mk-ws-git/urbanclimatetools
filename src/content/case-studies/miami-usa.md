---
city: "Miami"
country: "United States"
continent: "North America"
lat: 25.7617
lng: -80.1918
title: "Living with Water: Miami's Sea Level Rise Adaptation Strategy"
tagline: "Miami is funding flood and sea-level-rise projects through a $400 million bond and a decades-long stormwater plan"
themes: [coastal, flood, planning]
toolsUsed: ["noaa-slr", "floodmap-net", "stormwater-calculator", "noaa-digital-coast"]
population: "470,000"
year: 2017
impact: "Voters approved the $400 million Miami Forever Bond in 2017, with about $192 million for sea-level rise and flood prevention; the city's stormwater master plan calls for roughly $3.8 billion in drainage spending over four decades."
statValue: "$192M"
statLabel: "of the $400M Miami Forever Bond for flood and sea-level rise"
featured: false
image: "/images/cities/miami.jpg"
imageAlt: "Brickell skyline in Miami, Florida"
imageCredit: "Photo: Phillip Pessar, CC BY 2.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Brickell_Miami_Florida_Skyline_31_August_2023.jpg"
published: "2026-07-22"
diagram:
  title: When the sea comes up through the ground
  intro: Miami sits on porous limestone, so seawater rises through the ground and floods streets on sunny days.
  states:
  - id: before
    label: King Tide
    kind: problem
    status: Sunny-day flooding
    caption: At high tide, seawater backs up through drains and the porous ground into the streets.
    show:
    - sun
    - sea-high
    - flood-street
    - pipe
    labels:
    - at: street
      text: Sunny-day flood
      tone: water
    spots:
    - at: pipe
      title: Through the drains
      text: Seawater pushes up the drains at high tide.
    - at: ground
      title: Porous limestone
      text: Seawalls alone cannot stop water rising through the ground.
  - id: after
    label: Valves & Pumps
    kind: now
    status: Miami Forever Bond, 2017
    figure: $192M
    caption: of the $400 million bond set aside for sea-level rise and flood prevention, starting with low-cost fixes.
    show:
    - sun
    - sea
    - pipe
    - backflow-valve
    - pump
    - raised-road
    spots:
    - at: ground
      title: Backflow valves
      text: Tidal valves stop seawater pushing up through the drains.
    - at: street
      title: Raised roads
      text: Miami Beach raises roads and adds pumps, which can push water onto neighbouring lots.
    - at: far
      title: $3.8 billion plan
      text: The stormwater master plan calls for about $3.8 billion over four decades.
---

## Background

Miami sits on porous limestone, so seawalls alone cannot stop seawater reaching the surface through the ground. Flooding already occurs on sunny days at high tides, and the city and Miami Beach have each pursued separate adaptation programmes.

## The strategy

- **Miami Forever Bond (City of Miami, 2017):** a $400 million general obligation bond, of which about $192 million is for sea-level rise and flood prevention
- **Early projects:** the first flood tranche favours low-cost measures such as tidal backflow valves and added capacity at existing pump stations
- **Stormwater master plan:** calls for around $3.8 billion in drainage spending over about four decades, with the bond as one funding source
- **Miami Beach (separate programme):** a roughly $400 to $500 million effort to raise roads and install pumps, with reports of as many as 80 pump stations

## Challenges

Raised roads can be contested by property owners and can move water onto neighbouring lots. Funding needs far exceed the bond, and the biggest drainage basins are handled through the longer-term master plan.

## Lessons

Cities facing chronic flooding can start with fast, low-cost fixes while financing a long-term programme, and need to plan for the equity and drainage side effects of raising streets.

## Sources

- [City of Miami: Miami Forever Bond](https://www.miami.gov/My-Government/Departments/Office-of-Capital-Improvements/Miami-Forever-Bond)
- [NPR: As waters rise, Miami Beach builds higher streets](https://www.npr.org/2016/05/10/476071206/as-waters-rise-miami-beach-builds-higher-streets-and-political-willpower)
