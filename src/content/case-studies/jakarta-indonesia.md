---
city: "Jakarta"
country: "Indonesia"
continent: "Asia"
lat: -6.2088
lng: 106.8456
title: "Sinking City: Jakarta's Race Between Subsidence and the Sea"
tagline: "Jakarta is sinking by centimetres a year, and the debate is whether a giant sea wall treats the cause or only the symptom"
themes: [coastal, flood, planning]
toolsUsed: ["floodmap-net", "thinkhazard", "copernicus-c3s", "glofas"]
population: "About 10 million"
year: 2024
impact: "Jakarta is sinking by about 3.5 cm a year on average (BRIN), and has sunk by as much as 4 metres in places over four decades, leaving roughly 40% of the city below sea level; groundwater pumping is the main driver."
statValue: "2030"
statLabel: "target for piped water across the whole city, to cut groundwater pumping"
featured: false
image: "/images/cities/jakarta.jpg"
imageAlt: "People wade through flooded streets in Jakarta, with a monument and office buildings behind"
imageCredit: "Photo: VOA Indonesian Service, Public domain, via Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:VOA_People_walk_through_Jakarta%27s_flooded_streets.jpg"
published: "2026-10-29"
diagram:
  title: A sinking city behind a sea wall
  intro: Jakarta’s land is sinking, mainly because so much groundwater is pumped out.
  states:
  - id: cause
    label: Pumping Water
    kind: problem
    status: The cause
    figure: 3.5 cm
    caption: average sinking a year (BRIN estimate), with parts of the city down by up to 4 metres in four decades.
    show:
    - sea
    - well
    - aquifer-low
    - sinking
    labels:
    - at: open
      text: Ground sinking
      tone: hot
    spots:
    - at: ground
      title: Groundwater pumping
      text: Households, offices and industry pump groundwater, and limits are lax.
    - at: homes
      title: Few piped connections
      text: Piped water reaches only a little over a quarter of households.
  - id: response
    label: Sea Wall
    kind: now
    status: Planned, first stage 21 km
    caption: A giant sea wall is planned, starting with about 21 km of Jakarta’s north coast. Wider cost estimates run as high as $60 billion.
    show:
    - sea-high
    - sea-wall
    - well
    - sinking
    labels:
    - at: far
      text: Sea wall
    spots:
    - at: far
      title: Holds back the sea
      text: The wall blocks the sea but does not stop the land sinking.
    - at: homes
      title: Piped water by 2030
      text: The city says piped water will reach everyone by 2030, cutting the need for groundwater.
---

## Background

Jakarta sits on a low, river-crossed coastal plain. Indonesia's national research agency BRIN estimates the land is sinking by about 3.5 centimetres a year on average, and parts of the city have dropped by up to 4 metres over the past four decades. Other estimates vary widely by neighbourhood.

## The cause

Experts identify massive groundwater extraction by households, offices and industry as the main driver of subsidence. Jakarta's piped-water network reaches only a little over a quarter of households, so many people and businesses rely on pumped groundwater. Rules restricting extraction have covered limited areas and enforcement has been criticised as lax. Some consultants argue that stopping deep groundwater use would halt the sinking within years.

## The response

- **Giant sea wall (Garuda / NCICD):** the original concept combined a roughly 15-mile outer sea wall with 17 artificial islands to close off Jakarta Bay. Critics say it does not address subsidence, the underlying reason for flooding
- **Scaled up:** the president has since pushed a much larger plan for a sea wall along Java's northern coast, with an initial stage on about 21 km of Jakarta's north coast; wider cost estimates run as high as $60 billion
- **Water supply:** the city has said that by 2030 piped water will reach the whole city, which would reduce the need for groundwater


## Lessons

Flood protection that ignores the cause of the sinking offers limited protection, as BRIN researchers have noted. Closing the piped-water gap and enforcing groundwater limits are the measures most directly tied to slowing subsidence.

## Sources

- [PreventionWeb: In flood-prone Jakarta, will "Giant Sea Wall" plan sink or swim?](https://www.preventionweb.net/news/flood-prone-jakarta-will-giant-sea-wall-plan-sink-or-swim)
- [Jakarta Post: Prabowo revives plan to build giant seawall](https://www.thejakartapost.com/business/2024/01/11/prabowo-revives-plan-to-build-giant-seawall-across-java-coastline)
- [Vietnam News: Jakarta sinks deeper as subsidence worsens flood risks](https://vietnamnews.vn/world/1763706/jakarta-sinks-deeper-as-subsidence-worsens-flood-risks.html)
- [Down To Earth: Jakarta acts to stop being the next Atlantis](https://www.downtoearth.org.in/environment/jakarta-acts-to-stop-being-the-next-atlantis-89334)
- [Jakarta Post: Protecting groundwater](https://www.thejakartapost.com/opinion/2023/11/18/protecting-groundwater)
