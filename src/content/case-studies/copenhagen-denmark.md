---
city: "Copenhagen"
country: "Denmark"
continent: "Europe"
lat: 55.6761
lng: 12.5683
title: "Cloudbursts and Carbon: Copenhagen's Climate Plans"
tagline: "After a devastating 2011 cloudburst, Copenhagen chose about 300 surface projects over a bigger sewer, alongside its carbon-neutral goal"
themes: [flood, planning, green, data]
toolsUsed: ["climate-resilience-toolkit", "copernicus-c3s"]
population: "794,000"
year: 2012
impact: "Copenhagen's Cloudburst Management Plan, drawn up after the 2011 cloudburst caused more than DKK 6 billion in damage, combines sewer upgrades with about 300 surface projects, estimated at DKK 13 billion versus DKK 20 billion for a conventional sewer-only option."
statValue: "~300"
statLabel: "surface cloudburst projects in the city's plan"
featured: true
image: "/images/cities/copenhagen.jpg"
imageAlt: "Christiansborg Palace seen from the Marble Bridge, Copenhagen"
imageCredit: "Photo: Moahim, CC BY-SA 4.0, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:2018_-_Christiansborg_from_the_Marble_Bridge.jpg"
published: "2026-07-22"
diagram:
  title: The three options Copenhagen weighed
  intro: After the 2011 cloudburst, the city compared doing nothing, building bigger sewers, or managing the water on the surface.
  states:
  - id: nothing
    label: Do Nothing
    kind: past
    status: What happened in July 2011
    figure: ~DKK 16bn
    caption: 'of flood damage expected over 100 years if the city changed nothing. The 2011 cloudburst alone did more than DKK 6 billion: the sewers filled and water ran into streets and basements.'
    show:
    - rain
    - pipe
    - flood-street
    - flood-basement
    - park
    labels:
    - at: street
      text: Flooded street
      tone: water
    - at: basement
      text: Basement
    spots:
    - at: pipe
      title: Sewer at capacity
      text: In a cloudburst far more rain falls than the pipes can take.
    - at: homes
      title: Basements flood
      text: Water backs up from the street into homes.
  - id: sewer
    label: Bigger Sewers
    kind: rejected
    status: 'Not chosen: the most expensive'
    figure: ~DKK 20bn
    caption: to rebuild the sewers much larger underground. It keeps water off the street but adds nothing above ground.
    show:
    - rain
    - pipe-big
    - park
    labels:
    - at: street
      text: Street
    spots:
    - at: pipe
      title: A much bigger pipe
      text: The sewer-only option was costed at about DKK 20 billion.
    - at: open
      title: Nothing new above ground
      text: Streets and parks stay as they are.
  - id: plan
    label: Cloudburst Plan
    kind: chosen
    status: The option Copenhagen chose
    figure: ~DKK 13bn
    caption: for expanded sewers plus about 300 surface projects that hold and steer the water, built over at least 20 years and chosen year by year.
    show:
    - rain
    - pipe
    - water-steered
    - rain-garden
    - park-basin
    labels:
    - at: street
      text: Water steered on road
      tone: water
    - at: water
      text: Park holds water
      tone: water
    spots:
    - at: verge
      title: Green street
      text: Planted beds slow the water down and soak some of it up.
    - at: open
      title: A park that can flood
      text: Retention spaces fill up in a storm and are ordinary parks the rest of the time.
    - at: pipe
      title: Sewers, expanded
      text: The plan still expands the sewers, alongside the surface projects.
  compare:
    bars:
    - state: nothing
      label: 1 Do nothing
      value: 16
      display: ~DKK 16bn
      note: damage over 100 years
    - state: sewer
      label: 2 Bigger sewers
      value: 20
      display: ~DKK 20bn
      note: to build
    - state: plan
      label: 3 Cloudburst plan
      value: 13
      display: ~DKK 13bn
      note: to build
    source: Estimates from the city's economic assessment, via Climate-ADAPT and C40.
---

## Background

In 2012 Copenhagen adopted a goal of becoming carbon neutral by 2025 and also set about adapting to heavier rain. The two efforts shaped the city's wider climate agenda.

## Cloudburst Management Plan

- The 2011 cloudburst, the largest of four major rain events in six years, caused damage of more than DKK 6 billion, excluding direct repair costs to municipal infrastructure
- Without action, an economic assessment estimated about DKK 16 billion of damage over 100 years
- The chosen solution combines expanded sewers with around 300 surface projects, such as retention and drainage, with a minimum 20-year timeframe
- The city estimated this at about DKK 13 billion, compared with DKK 20 billion for a traditional sewer-only option, and each year decides which projects to build

## Carbon neutrality

Copenhagen's 2025 carbon-neutral target was widely cited as the most ambitious for a capital city.

## Lessons

Surface solutions can be cheaper than larger pipes and also add parks and public space, but they take decades to deliver and need steady annual prioritisation.

## Sources

- [Climate-ADAPT: the economics of Copenhagen's Cloudburst Management Plan](https://climate-adapt.eea.europa.eu/en/metadata/case-studies/the-economics-of-managing-heavy-rains-and-stormwater-in-copenhagen-2013-the-cloudburst-management-plan/)
- [C40: Copenhagen cloudburst case study](https://www.c40.org/?p=26985)
