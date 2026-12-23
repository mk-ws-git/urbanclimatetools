---
city: "Santiago"
country: "Chile"
continent: "South America"
lat: -33.4489
lng: -70.6693
title: "Cooling an Unequal City: Santiago's Green-Infrastructure Push"
tagline: "Santiago is targeting its hottest, least-green neighbourhoods with parks and nature-based cooling"
themes: [heat, green, planning]
toolsUsed: ["eea-urban-heat-island", "i-tree", "qgis"]
population: "6.9 million"
year: 2018
impact: "University of Chile studies find urban parks cool their surroundings by about 1°C; the Stgo+ green-infrastructure plan sets out 10 strategies and 37 actions prioritising heat-vulnerable communes"
statValue: "~1°C"
statLabel: "local cooling measured around urban parks"
featured: false
image: "/images/cities/santiago.jpg"
imageAlt: "Santiago, Chile, with the Andes rising behind the city"
imageCredit: "Photo: Álvaro Orozco, CC BY 3.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Atardecer_En_Santiago_%28258224103%29.jpeg"
published: "2026-10-29"
diagram:
  title: Greening the hottest neighbourhoods first
  intro: In Santiago, wealthy eastern communes have plenty of trees and parks; dense southern ones have little.
  states:
  - id: before
    label: Little Green
    kind: problem
    status: Southern communes
    caption: The urban heat island falls hardest on residents with the least green space and the least ability to cope.
    show:
    - sun
    - heat-haze
    - asphalt
    - built-over
    labels:
    - at: street
      text: Hot, few trees
      tone: hot
    spots:
    - at: open
      title: Unequal green
      text: Eastern communes have abundant canopy; southern ones have little.
    - at: sky
      title: A basin that traps heat
      text: The Andes ring the city and poor ventilation holds the heat.
  - id: after
    label: Parks Targeted
    kind: now
    status: Stgo+ plan, from 2018
    figure: ~1 °C
    caption: local cooling measured around urban parks in southern communes, strongest under dense, tall tree canopy.
    show:
    - sun
    - cool-air
    - park
    - green-roof
    labels:
    - at: roof
      text: Green roof
    spots:
    - at: open
      title: Vacant lots to parks
      text: Stgo+ sets out 10 strategies and 37 actions, prioritised by heat and canopy mapping.
    - at: roof
      title: Simulated, not measured
      text: Green-roof cooling comes from simulations.
    - at: far
      title: No citywide check yet
      text: A citywide evaluation of canopy gain and temperature has not been done.
---

## Background

Santiago sits in a semi-arid basin ringed by the Andes, where summer heat and poor ventilation concentrate high temperatures — and green space is distributed deeply unequally. Wealthier eastern communes have abundant tree canopy and parks; dense pericentral and southern communes have little, so the urban heat island falls hardest on the residents least able to cope with it. Heat adaptation in Santiago is therefore also an equity question.

## The intervention

Research groups and the regional government have pushed **nature-based cooling targeted at the most heat-exposed, least-green areas**. The **Stgo+ green-infrastructure plan**, piloted from 2018 by the University of Chile with the regional housing authority, sets out **10 strategies and 37 actions** across scales — from converting vacant lots into parks, to green roofs, to rainwater-managing public squares. University studies use land-surface-temperature analysis and microclimate simulation to identify where new green space would cut heat the most.

## Results

- Studies of southern pericentral communes find **urban parks cool their surroundings by about 1°C**, with the effect strongest under dense, tall tree canopy.
- Simulation work indicates green roofs can meaningfully lower neighbourhood air temperatures in Santiago's climate.
- The Stgo+ framework provides a prioritisation method — matching interventions to the communes with the highest heat vulnerability and lowest canopy.

## Lessons

Santiago's value here is the **method**: using heat and canopy mapping to direct limited green-infrastructure budgets to where they close the biggest equity gap, rather than where greening is easiest. The caveat is that much of the evidence is still pilot- and simulation-based — a citywide evaluation of measured canopy gain and temperature change has not yet been done, so the results hold at the scale of the individual studies.

## Sources

- [Oppla / Connecting Nature — Santiago green-infrastructure case study](https://oppla.eu/casestudy/31121)
- [Universidad de Chile repository — urban parks and surface temperature](https://repositorio.uchile.cl/handle/2250/173635)
