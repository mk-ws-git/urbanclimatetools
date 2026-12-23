---
city: "Paris"
country: "France"
continent: "Europe"
lat: 48.8566
lng: 2.3522
title: "Cool Islands in the Schoolyard: Paris's OASIS Programme"
tagline: "Paris is converting its asphalt schoolyards into greened 'cool islands' that open to residents during heatwaves"
themes: [heat, green, planning]
toolsUsed: ["eea-urban-heat-island", "i-tree", "climate-adapt"]
population: "2.1 million"
year: 2018
impact: "10 pilot schoolyards greened under the EU-funded OASIS project (2018–2021); ~75 transformed by 2022, on the way to converting the city's roughly 700 schoolyards into cool islands by 2050"
statValue: "~75"
statLabel: "schoolyards greened by 2022 (goal: all ~700 by 2050)"
featured: false
image: "/images/cities/paris.jpg"
imageAlt: "View of Paris from the Montparnasse Tower."
imageCredit: "Photo: Shepard4711, CC BY-SA 2.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Paris_at_night%2C_4_July_2013.jpg"
published: "2026-10-29"
diagram:
  title: Schoolyards as cool islands
  intro: Schoolyards are among the largest public open spaces in dense Paris, and most are sealed asphalt.
  states:
  - id: before
    label: Asphalt Yard
    kind: problem
    status: Typical schoolyard
    caption: Sealed asphalt heats up sharply in summer, and yards sit empty outside school hours.
    show:
    - sun
    - heat-haze
    - schoolyard-asphalt
    labels:
    - at: open
      text: Hot asphalt
      tone: hot
    spots:
    - at: open
      title: Sealed ground
      text: No shade, no soil, and rain cannot soak in.
    - at: sky
      title: 2003 heatwave
      text: It killed an estimated 15,000 people across France and still guides the city’s heat planning.
  - id: after
    label: OASIS Yard
    kind: now
    status: ~75 yards by 2022
    figure: ~700
    caption: schoolyards to become cool islands, with all public yards targeted by 2050, after 10 EU-funded pilots.
    show:
    - sun
    - cool-air
    - schoolyard-green
    labels:
    - at: open
      text: Trees, water, soil
    spots:
    - at: open
      title: Asphalt out
      text: Trees, shade, water features and permeable ground go in.
    - at: far
      title: Pupils help design
      text: Children take part in redesigning their own yard.
    - at: homes
      title: Open to neighbours
      text: Opening yards out of hours needs staffing and rules as much as design.
---

## Background

Paris is one of Europe's densest cities, with little vegetation and a severe urban heat island — the 2003 heatwave killed an estimated 15,000 people across France and remains the reference event for the city's heat planning. Schoolyards are among the largest publicly owned open spaces in the dense core: typically sealed asphalt, they heat up sharply in summer and sit empty outside school hours.

## The intervention

The **OASIS programme** (Openness, Adaptation, Sensitisation, Innovation and Social ties) re-designs schoolyards as climate shelters — removing impermeable asphalt, planting trees and shade, adding water features and permeable ground, and involving pupils in the design. Ten pilot yards (four kindergartens, four primary and two middle schools) were delivered under an EU Urban Innovative Actions grant of about €5 million between 2018 and 2021. The redesigned yards are intended to open to the surrounding neighbourhood as **cool islands** during heatwaves.

## Results

- **10 pilot schoolyards** transformed under the UIA project (2018–2021).
- **~75 schoolyards** greened across Paris by 2022 as the programme scaled beyond the pilots.
- The city's stated goal is to convert its roughly **700 schoolyards** into cool islands, with all public schoolyards targeted by 2050.
- A GIS screening of ~670 facilities identified dozens with high cooling potential, helping the city prioritise which yards to convert first.

## Lessons

Schoolyards are a replicable, publicly controlled asset almost every city already owns — converting them needs no land acquisition and pairs climate adaptation with everyday benefits for children. Paris's experience also shows the limits: per-yard costs are significant, and opening yards to the public out of hours requires governance and staffing arrangements as much as design.

## Sources

- [EEA Climate-ADAPT — Paris OASIS schoolyard programme](https://climate-adapt.eea.europa.eu/en/metadata/case-studies/paris-oasis-schoolyard-programme-france)
- [EU Urban Innovative Actions — Paris OASIS](https://uia.urban-initiative.eu/en/operational-challenges/paris-oasis)
