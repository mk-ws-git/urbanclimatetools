---
city: "Vienna"
country: "Austria"
continent: "Europe"
lat: 48.2082
lng: 16.3738
title: "Cool Streets and Green Facades: Vienna's Layered Response to Urban Heat"
tagline: "Mist stations, cool zones, and thousands of new trees across a compact city"
themes: [heat, green, planning]
toolsUsed: ["envi-met", "i-tree", "climate-adapt"]
population: "1.9 million"
year: 2019
impact: "22 cool zones, ~100 mist stations, ~1,600 drinking fountains and up to ~4,500 trees planted per year; street trees cut daytime air temperatures by up to 1.2 °C (over 2 °C in shade)."
statValue: "1.2°C"
statLabel: "daytime cooling from street trees"
image: "/images/cities/vienna.jpg"
imageAlt: "Ivy-covered facade and green roof of a courtyard building in Vienna"
imageCredit: "Photo: WWWeb.pix, CC BY-SA 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Fassadenbegr%C3%BCnung_im_WUK_2025-09.jpg"
published: "2026-07-22"
diagram:
  title: Cool streets across the whole city
  intro: Vienna uses many small, repeatable measures in public space rather than one flagship project.
  states:
  - id: before
    label: Hot Street
    kind: problem
    status: Summer heat
    caption: Vienna is warming quickly, and summer heat is intensifying.
    show:
    - sun
    - heat-haze
    - cars
    - asphalt
    labels:
    - at: street
      text: Hot asphalt
      tone: hot
    spots:
    - at: street
      title: Cars and asphalt
      text: Hard, sunny streets with little shade.
    - at: homes
      title: Nowhere to cool off
      text: Few places nearby to drink water or rest in the shade.
  - id: after
    label: Cool Street
    kind: now
    status: Measured effect
    figure: up to 1.2 °C
    caption: lower daytime air temperature from street trees, and over 2 °C in shaded spots. More tree cover was the single most effective measure.
    show:
    - sun
    - cool-air
    - people
    - street-trees
    - mist
    - fountain
    - park
    spots:
    - at: street
      title: Mist on demand
      text: Sensors release spray-cooling above a set temperature; there are about 100 mist installations.
    - at: verge
      title: Water and shade
      text: About 1,600 drinking fountains and 22 cool zones open in summer.
    - at: open
      title: 4,500 trees a year
      text: Plus green facades and new parks.
---

## Background

Vienna, consistently ranked among the world's most liveable cities, is warming quickly and faces intensifying summer heat. Rather than a single flagship project, the city pursued a **layered network of small interventions** across public space.

## The intervention

- **Cool Streets**: car-free stretches with shade, seating, and cooling elements; sensors release spray-cooling when temperatures exceed a set threshold
- **22 "cool zones"** open in summer, roughly **100 mist installations**, and ~1,600 drinking fountains
- Planting up to **~4,500 trees per year**, plus green facades and new parks

## Results

Research on Vienna's nature-based measures found street trees lower daytime air temperatures by **up to 1.2 °C**, with **over 2 °C** of relief in shaded spots — with more tree cover the single most effective measure.

## Lessons

A distributed, repeatable toolkit — cool streets, mist, fountains, and above all trees — scales across a whole city and reaches people where they walk, complementing large green corridors.

## Sources

- [CoolLIFE good practice: Vienna Heat Action Plan (2025)](https://ieecp.org/wp-content/uploads/2025/12/CoolLIFE_GoodPractices_AustriaHeatActionPlanVienna.pdf)
- [City of Vienna: Heat Action Plan](https://www.wien.gv.at/en/environment/heat-action-plan)
- [GeoSphere Austria: Nature-based measures are effective against heat stress in Vienna (2025)](https://geosphere.at/en/news-and-events/news/nature-based-measures-are-effective-against-heat-stress-in-vienna)
- [Devdiscourse: Nature-based solutions show power to cool Vienna's urban heat (2025)](https://www.devdiscourse.com/article/science-environment/3636176-nature-based-solutions-show-power-to-cool-viennas-urban-heat-with-trees-and-green-roofs)
- [Raintime: 22 cool streets in Vienna ensure cooling (2020)](https://www.raintime.at/en/?p=2692)
