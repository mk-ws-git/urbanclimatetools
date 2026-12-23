---
city: "Barcelona"
country: "Spain"
continent: "Europe"
lat: 41.3874
lng: 2.1686
title: "Superblocks: Reclaiming Barcelona's Streets from Cars"
tagline: "Reorganising the grid into car-light 'superilles' to cut pollution, heat, and noise"
themes: [heat, planning, green]
toolsUsed: ["envi-met", "i-tree", "climate-adapt"]
population: "1.6 million"
year: 2016
impact: "In the Sant Antoni superblock, NO₂ fell roughly 25% and daytime noise dropped about 3.5 dB within a year; the city plans a wider network of superblocks and green axes."
statValue: "25%"
statLabel: "drop in NO₂ in the superblock"
image: "/images/cities/barcelona.jpg"
imageAlt: "Pedestrianised Superilla street in Sant Antoni, Barcelona, with trees and planters"
imageCredit: "Photo: Cataleirxs, CC BY-SA 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Superilla_del_barri_de_Sant_Antoni%2C_Barcelona.jpg"
published: "2026-07-22"
diagram:
  title: Giving streets back to people
  intro: A superblock groups nine city blocks and keeps through-traffic on the outside streets.
  states:
  - id: before
    label: Through Traffic
    kind: problem
    status: The Eixample grid
    caption: Dense 19th-century streets with little greenery and some of Europe’s worst traffic pollution and noise.
    show:
    - sun
    - cars
    - heat-haze
    - asphalt
    labels:
    - at: street
      text: Traffic, NO₂, noise
      tone: hot
    spots:
    - at: street
      title: Cars everywhere
      text: Through-traffic runs on every street in the grid.
    - at: open
      title: Little greenery
      text: The dense grid left little room for trees and parks.
  - id: after
    label: Superblock
    kind: now
    status: Sant Antoni superblock
    figure: ~25%
    caption: drop in NO₂ at one crossing within a year, with daytime noise down about 3.5 dB and over 900 people an hour using the reclaimed space.
    show:
    - sun
    - people
    - street-trees
    - rain-garden
    - park
    labels:
    - at: verge
      text: Permeable ground
    spots:
    - at: street
      title: Junctions become plazas
      text: Motor traffic is limited to the perimeter streets.
    - at: verge
      title: Trees and shade
      text: New trees, shade and permeable surfaces lower street temperatures.
    - at: open
      title: Green axes
      text: The plan turns one in three Eixample streets into linear parks.
    - at: homes
      title: Who benefits
      text: Cities need to watch for traffic displacement and “green gentrification”.
---

## Background

Barcelona's dense 19th-century Eixample grid left little room for greenery and exposed residents to some of Europe's worst traffic pollution and noise. The *superilla* (superblock) model, piloted in Poblenou in 2016, groups nine city blocks and restricts through-traffic inside them — freeing interior streets for people, planting, and play.

## The intervention

- **Superblocks** limit motor traffic to perimeter streets, reclaiming interior junctions as plazas
- **Green axes**: a plan to convert one-in-three Eixample streets into linear parks connecting green space
- New **trees, shade, and permeable surfaces** to lower street-level temperatures

## Results

In the Sant Antoni superblock, the Barcelona Public Health Agency measured **NO₂ concentrations down around 25%** at the Comte Borrell–Tamarit crossing (autumn 2017 against autumn 2018) and average daytime noise down about **3.5 dB**, while the reclaimed space was used by more than 900 people an hour.

## Lessons

Redistributing street space is a powerful, relatively low-cost climate-and-health intervention — but it requires careful attention to displacement of traffic and to "green gentrification" so benefits reach existing residents.

## Sources

- [Barcelona Public Health Agency (ASPB): Salut als carrers, evaluation of the Sant Antoni and Poblenou superblocks (results report, English)](https://www.aspb.cat/wp-content/uploads/2021/10/English-ASPB_salut-carrers-resultsreport-Superblocks.pdf)
- [WHO: Barcelona, using urban design to improve urban health](https://www.who.int/news-room/feature-stories/detail/barcelona-using-urban-design-to-improve-urban-health)
- [European Commission Urban Mobility Observatory: Barcelona's experience and plans for superblocks (2022)](https://urban-mobility-observatory.transport.ec.europa.eu/news-events/news/barcelonas-experience-and-plans-superblocks-2022-11-14_en)
