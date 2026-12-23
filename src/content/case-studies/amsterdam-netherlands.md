---
city: "Amsterdam"
country: "Netherlands"
continent: "Europe"
lat: 52.3676
lng: 4.9041
title: "Climate-Adaptive Urban Design: Amsterdam's Neighbourhood Resilience Agenda"
tagline: "Amsterdam is trialling blue-green roofs and subsidies, but only a small share of suitable roofs is in use"
themes: [flood, green, planning]
toolsUsed: ["stormwater-calculator", "climate-resilience-toolkit"]
population: "921,000"
year: 2020
impact: "The RESILIO project installed about 10,000 m² of smart blue-green roofs in Amsterdam between 2018 and 2022; a nationwide survey found about 60% of Amsterdam roof area suitable for greening but only about 4% in use."
statValue: "10,000 m²"
statLabel: "smart blue-green roofs installed 2018 to 2022"
featured: false
image: "/images/cities/amsterdam.jpg"
imageAlt: "Aerial view of Amsterdam's concentric canals"
imageCredit: "Photo: Andrés Barrios, CC BY-SA 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Imagen_de_los_canales_conc%C3%A9ntricos_en_%C3%81msterdam.png"
published: "2026-07-22"
diagram:
  title: Roofs that hold the rain
  intro: Rooftops are a large, mostly unused surface, so Amsterdam uses them against flooding, drought and heat.
  states:
  - id: before
    label: Bare Roof
    kind: problem
    status: Most roofs today
    caption: Around 60% of Amsterdam’s roof area is suitable for greening, yet only about 4% is used. Rain runs straight off into the drains.
    show:
    - rain
    - pipe
    - flood-street
    labels:
    - at: roof
      text: Bare roof
    - at: street
      text: Runoff
      tone: water
    spots:
    - at: roof
      title: Unused space
      text: A nationwide survey found most of the city’s roof area could be greened right away.
    - at: pipe
      title: Straight to the sewer
      text: Rain from bare roofs goes into the drains all at once in a storm.
  - id: after
    label: Blue-Green Roof
    kind: now
    status: RESILIO, 2018 to 2022
    figure: 10,000 m²
    caption: of smart blue-green roofs installed on housing association and private homes by the city, the water authority Waternet and housing corporations.
    show:
    - rain
    - blue-roof
    - pipe
    labels:
    - at: roof
      text: Water held on roof
      tone: water
    spots:
    - at: roof
      title: Stores rain on the roof
      text: Blue-green roofs hold rainwater on the roof instead of sending it straight to the drains.
    - at: homes
      title: Subsidies
      text: Support of up to 50% of the cost has been reported, for roofs of at least 30 m².
    - at: far
      title: What limits uptake
      text: Inconsistent subsidies make housing associations reluctant to commit.
---

## Background

Amsterdam's adaptation strategy aims to reduce the impacts of flooding, drought and heat. Rooftops are a large, mostly unused surface, so green and blue-green roofs are one of the city's main tools.

## Approach

- **RESILIO:** a collaboration of the municipality, the water authority Waternet and housing corporations that installed about 10,000 m² of smart blue-green roofs on housing association and private homes (2018 to 2022)
- **Subsidies:** support of up to 50% of the cost has been reported, with a per-m² cap and a minimum roof area of 30 m²; the municipality publishes the current terms

## What limits uptake

A nationwide survey found that around 60% of Amsterdam's roof area is immediately suitable for greening, yet only about 4% is used. A 2024 TU Delft thesis found that inconsistent subsidy availability undermines housing associations' willingness to commit, and recommended linking green roofs to energy-label improvements and introducing a stormwater fee.

## Lessons

Pilot projects prove the technology, but steady funding and incentives matter more for scale than any single installation.

## Sources

- [Urban Innovative Actions: RESILIO](https://www.uia-initiative.eu/en/pdf/2543)
- [IO+: Green roofs vs. heat](https://ioplus.nl/en/posts/green-roofs-vs-heat-995-of-dutch-roofs-remain-unused)
- [TU Delft: green roofs and housing associations in Amsterdam](https://repository.tudelft.nl/record/uuid:93db8e91-e4b9-44a3-a113-f810a41c51b6)
