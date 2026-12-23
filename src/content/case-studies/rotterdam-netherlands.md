---
city: "Rotterdam"
country: "Netherlands"
continent: "Europe"
lat: 51.9244
lng: 4.4777
title: "The Water City: Rotterdam's Adaptive Architecture for a Flooded Future"
tagline: "Rotterdam's Benthemplein shows how a public square can double as stormwater storage"
themes: [flood, coastal, green, planning]
toolsUsed: ["floodmap-net", "noaa-slr", "stormwater-calculator"]
population: "651,000"
year: 2013
impact: "Benthemplein, opened in December 2013, was billed as the world's first full-scale water square; its basins hold about 1.7 million litres of rainwater and double as a sports and play space in dry weather."
statValue: "1.7M L"
statLabel: "stored by one water square"
featured: false
image: "/images/cities/rotterdam.jpg"
imageAlt: "View over Rotterdam from the roof of the Maassilo"
imageCredit: "Photo: Rob Oo, CC BY 2.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:A_view_of_Rotterdam%2C_taken_from_the_roof_of_the_Maassilo%2C_Rotterdam%2C_The_Netherlands.jpg"
published: "2026-07-22"
diagram:
  title: A square that becomes a pond
  intro: Benthemplein water square (2013) stores stormwater in public space instead of hiding it underground.
  states:
  - id: dry
    label: Dry Day
    kind: now
    status: Most days
    caption: The three sunken basins are places to play basketball, skate and gather.
    show:
    - sun
    - people
    - water-square-dry
    - pipe
    labels:
    - at: open
      text: Sunken basins
    spots:
    - at: open
      title: A sports square
      text: Basins double as courts and seating in dry weather.
    - at: far
      title: €4.5 million
      text: Everyday use helps justify the cost of the storage.
  - id: wet
    label: Heavy Rain
    kind: now
    status: In a storm
    figure: 1.7M L
    caption: of stormwater the 9,000 m² square can hold (some sources say up to 2 million litres), keeping it out of the sewers.
    show:
    - rain
    - water-square
    - water-steered
    - pipe
    labels:
    - at: water
      text: Basins fill
      tone: water
    spots:
    - at: street
      title: Water led in
      text: Rain from the surrounding streets is directed into the basins.
    - at: water
      title: Held until the storm passes
      text: Water stays in the square instead of overloading the sewers.
---

## Background

Much of Rotterdam lies below sea level, so managing water is a core design task. The city has experimented with ways to make stormwater storage visible and useful rather than hiding it underground.

## Key project: Benthemplein water square

- **Opened:** 4 December 2013, described as the first full-scale water square
- **Design:** by De Urbanisten, covering about 9,000 m², with three sunken basins
- **Capacity:** sources give about 1.7 million litres, with some quoting up to 1.8 to 2 million
- **Cost:** a project sheet lists about €4.5 million
- **Everyday use:** in dry weather the basins serve as places to play basketball, skate and gather

## Lessons

Combining storage with public space lets a city justify the investment through everyday use.

## Sources

- [Delta Programme: Delta Commissioner opens Water Square in Rotterdam](https://english.deltaprogramma.nl/latest/news/2013/12/04/delta-commissioner-opens-water-square-in-rotterdam)
- [De Urbanisten: Watersquare Benthemplein](https://www.urbanisten.nl/work/benthemplein)
