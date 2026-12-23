---
city: "Mexico City"
country: "Mexico"
continent: "North America"
lat: 19.4326
lng: -99.1332
title: "Harvesting the Rain in a Sinking City: Mexico City's Water Resilience Push"
tagline: "One of the world's largest residential rainwater-harvesting programmes confronts subsidence and scarcity"
themes: [flood, planning, data]
toolsUsed: ["wri-aqueduct", "stormwater-calculator"]
population: "9.2 million (21M metro)"
year: 2019
impact: "Cosecha de Lluvia installed 62,700+ residential rainwater-harvesting systems by the end of 2023, one of the largest such programmes anywhere, as the city battles land subsidence of up to 50 cm per year."
statValue: "62,700+"
statLabel: "rainwater systems installed"
image: "/images/cities/mexico-city.jpg"
imageAlt: "Mexico City's Reforma skyline above the tree canopy of Chapultepec Park"
imageCredit: "Photo: Jonathan Salvador, CC BY-SA 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Mexico_City_Reforma_skyline.jpg"
published: "2026-07-22"
diagram:
  title: Catching rain on every roof
  intro: Built on a drained lake bed, Mexico City both floods and runs dry, and over-pumping makes it sink.
  states:
  - id: before
    label: Pumped Dry
    kind: problem
    status: The problem
    caption: Over-extraction of groundwater makes the land sink by up to 50 cm a year, cracking pipes and buildings, while aquifers run low.
    show:
    - rain
    - well
    - aquifer-low
    - sinking
    labels:
    - at: ground
      text: Aquifer running low
      tone: water
    spots:
    - at: ground
      title: Pumping the aquifer
      text: Water is drawn from below faster than it is replaced.
    - at: open
      title: Sinking ground
      text: The old lakebed compacts as water is removed.
  - id: after
    label: Rain Harvest
    kind: now
    status: Cosecha de Lluvia, since 2019
    figure: 62,700+
    caption: household rainwater systems installed across nine boroughs by the end of 2023; the city reported over 73,000 by August 2024.
    show:
    - rain
    - rain-tank
    - aquifer
    labels:
    - at: homes
      text: Rain to tank
      tone: water
    spots:
    - at: homes
      title: Roof to tank
      text: Systems capture, filter and store roof runoff for household use.
    - at: verge
      title: Eight months a year
      text: A system can supply most of a home’s water in the rainy season.
    - at: ground
      title: Not a silver bullet
      text: Sinking and leaking pipes still need longer-term fixes.
---

## Background

Built on a drained lake bed, Mexico City faces a paradox: it floods and it runs dry. Over-extraction of groundwater and the compaction of the ancient lakebed cause **land subsidence of up to 50 cm per year**, cracking pipes and buildings, while depleted aquifers and leaky infrastructure threaten supply for millions.

## The intervention

- **Cosecha de Lluvia** ("rain harvest"), launched 2019, subsidises and installs **residential rainwater-harvesting systems**, prioritising water-stressed, lower-income boroughs
- Systems capture, filter, and store roof runoff for household use, easing pressure on the aquifer
- The social enterprise **Isla Urbana** helped design the programme and installed its first 10,000 systems in 2019

## Results

By the end of 2023 the programme had installed **more than 62,700 systems** across nine boroughs, and the city reported over 73,000 by August 2024. Research behind the programme found a household system can supply most of a home's water for about eight months of the year, in the rainy season.

## Lessons

Decentralised rainwater harvesting is not a silver bullet for a sinking megacity, but at scale it reduces aquifer stress, buffers supply shocks, and builds household-level resilience — while the deeper subsidence and infrastructure challenges demand parallel, longer-term fixes.

## Sources

- [SEDEMA (Mexico City Environment Secretariat): Internal evaluation of the Cosecha de Lluvia social programme 2023 (Spanish)](https://sedema.cdmx.gob.mx/storage/app/media/CosechaDeLluvia/Evaluacion_interna_del_programa_social_Cosecha_de_Lluvia_2023.pdf)
- [Mexico Business News: SEDEMA installs 73,000 rain harvesting systems (2024)](https://mexicobusiness.news/agribusiness/news/sedema-installs-73000-rain-harvesting-systems)
- [Columbia Climate School: Study shows rainwater harvesting can help Mexico City (2021)](https://news.climate.columbia.edu/2021/01/14/study-rainwater-harvesting-mexico-city/)
- [Eos: The looming crisis of sinking ground in Mexico City (2021)](https://eos.org/research-spotlights/the-looming-crisis-of-sinking-ground-in-mexico-city)
