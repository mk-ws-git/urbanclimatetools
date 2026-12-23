---
city: "Doha"
country: "Qatar"
continent: "Asia"
lat: 25.2854
lng: 51.5310
title: "Air-Conditioning the Outdoors: Doha's Extreme-Heat Adaptation"
tagline: "With cooling already around 80% of its electricity, Doha is shading streets and modelling nature-based ways to cut extreme heat"
themes: [heat, data, planning]
toolsUsed: ["envi-met", "eea-urban-heat-island", "copernicus-c3s"]
population: "2.4 million"
year: 2022
impact: "HBKU ENVI-met modelling of combined green roofs, trees and parks projects more than 4°C lower peak air temperature and over 20% lower building cooling demand; Ashghal has added shaded, cooled pedestrian routes in city parks"
statValue: ">4°C"
statLabel: "modelled peak-temperature cut from nature-based cooling"
featured: false
image: "/images/cities/doha.jpg"
imageAlt: "Skyline, Doha, Qatar"
imageCredit: "Photo: Zairon, CC BY 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Doha_Skyline_03.jpg"
published: "2026-10-29"
diagram:
  title: Cooling with machines or with nature
  intro: Summer in Doha regularly passes 45 °C. The city relies on mechanical cooling and is testing nature-based options.
  states:
  - id: now
    label: Air Conditioning
    kind: now
    status: Today
    caption: Air conditioning uses roughly 80% of Qatar’s electricity. It cools indoors but adds energy demand and waste heat.
    show:
    - sun
    - heat-haze
    - ac-units
    - cooled-path
    labels:
    - at: street
      text: Waste heat
      tone: hot
    spots:
    - at: homes
      title: Compressors
      text: Each unit pumps heat back out into the street.
    - at: open
      title: Cooled park routes
      text: The public works authority Ashghal built shaded, cooled walking and jogging routes in parks.
    - at: far
      title: District cooling
      text: Large districts are cooled from central plants rather than building by building.
  - id: green
    label: Nature-Based
    kind: goal
    status: Modelled, not yet measured
    figure: '>4 °C'
    caption: lower peak air temperature in HBKU modelling of green roofs and facades, street trees and a park, plus over 20% lower building cooling demand.
    show:
    - sun
    - green-roof
    - green-facade
    - street-trees
    - park
    - cool-air
    labels:
    - at: roof
      text: Green roof
    spots:
    - at: roof
      title: Green roofs and facades
      text: Intensive planting on buildings is part of the modelled strategy.
    - at: street
      title: Street trees and a park
      text: Trees and a new park add shade and cooler air.
    - at: verge
      title: A model, not a result
      text: These gains come from simulations. Built pilots are the next step.
---

## Background

Doha is one of the hottest cities on Earth, with summer temperatures regularly above 45°C and high humidity off the Gulf. Qatar's response has leaned heavily on mechanical cooling — air conditioning accounts for roughly **80% of the country's electricity use** — which cools indoor (and increasingly outdoor) space at the cost of energy, emissions and waste heat, a loop that worsens the underlying problem. The adaptation question for Doha is how to keep people safe in extreme heat without only adding more compressors.

## The intervention

Two tracks run in parallel. First, **engineered outdoor cooling and shading**: the public works authority Ashghal has built shaded, actively cooled walking and jogging routes in city parks (for example at Al Gharrafa and Umm Al Seneem), and large districts rely on **district cooling** rather than building-by-building units. Second, **evidence for nature-based alternatives**: researchers at Hamad Bin Khalifa University (HBKU) use ENVI-met and building-energy simulation to test how far greening could substitute for mechanical cooling in Doha's climate.

## Results

- HBKU modelling of a combined strategy — intensive green roofs and façades, street trees and an urban park — projects **more than 4°C lower peak air temperature**, shorter extreme-heat-stress periods, and **over 20% (up to ~24%) lower building cooling demand**.
- Ashghal's cooled, shaded park routes make outdoor activity viable through peak summer for residents who would otherwise be confined indoors.

## Lessons

Doha is the Gulf test of an uncomfortable trade-off: mechanical and district cooling deliver reliable relief today but entrench energy demand and waste heat, while the nature-based gains are so far **modelled rather than measured** on the ground. Extreme-heat adaptation here is real but early: the modelling shows that significant cooling and energy savings are physically achievable, and built pilots are the next step to confirm those numbers outdoors.

## Sources

- [HBKU — Sustainable urban cooling in Doha](https://www.hbku.edu.qa/en/news/sustainable-urban-cooling-in-doha)
- [Gulf Times — With shaded routes, walking in Doha gets cooler in summer](https://www.gulf-times.com/article/729858/qatar/with-shaded-routes-walking-in-doha-gets-cooler-in-summer)
