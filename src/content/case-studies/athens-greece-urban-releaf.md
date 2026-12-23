---
city: "Athens"
country: "Greece"
continent: "Europe"
lat: 37.9838
lng: 23.7275
title: "Three Trees, 30% Canopy, 300 Metres: Testing Every Athens Building Against the 3-30-300 Rule"
tagline: "Satellite canopy maps, citizen tree data and an open building-by-building greening check"
themes: [green, heat, data]
toolsUsed: ["urban-releaf-toolkit", "qgis", "tree-equity-score"]
population: "643,000 (municipality, 2021 census)"
year: 2023
impact: "Of 86,419 buildings in Urban ReLeaf's open 3-30-300 assessment of Athens (CC BY 4.0, December 2026), only 1.9% have 30% tree canopy within 500 m and 1.1% meet all three parts of the rule (Urban Climate Tools count of the published data)."
statValue: "1.9%"
statLabel: "of Athens buildings have 30% canopy within 500 m"
published: "2027-01-12"
diagram:
  title: Measuring heat and trees, street by street
  intro: Urban ReLeaf combined heat readings from outdoor workers with an open, building-by-building check of the 3-30-300 rule.
  states:
  - id: heat
    label: Heat at Street Level
    kind: past
    status: June to September 2025
    figure: 208,000+
    caption: temperature and humidity readings from 92 municipal cleaning workers on their daily routes.
    show: [sun, heat-haze, asphalt, cars, people]
    labels:
    - { at: street, text: Sensors on workers, tone: hot }
    spots:
    - { at: street, title: Wearable sensors, text: "Cleaning workers carried temperature and humidity sensors across all districts of Athens." }
    - { at: sky, title: Where shade is needed, text: "The project says the data is helping Athens find where more shade, cooling or worker protection is needed." }
    - { at: verge, title: Trees recorded by residents, text: "In Athens and Mannheim, almost 240 residents recorded more than 380 trees in the Tree Registry app." }
  - id: check
    label: The 3-30-300 Check
    kind: now
    status: Open data, December 2026
    figure: "1.9%"
    caption: of 86,419 Athens buildings have 30% tree canopy within 500 m. Only 1.1% meet all three parts of the rule.
    show: [sun, heat-haze, street-trees, asphalt, cars, people, park]
    labels:
    - { at: street, text: "3 trees nearby: 62.7%" }
    - { at: open, text: "Park in 300 m: 36.6%" }
    spots:
    - { at: street, title: Three trees, text: "62.7% of buildings have at least three trees within 25 m." }
    - { at: open, title: A park within 300 m, text: "36.6% of buildings can reach a green-space entrance within 300 m on foot." }
    - { at: far, title: The canopy gap, text: "Averaged across buildings, canopy within 500 m is about 10%, far below the 30% target." }
    - { at: sky, title: Indicative, not validated, text: "The 3-30-300 layer has had no dedicated validation. These counts are our own tally of the published file." }
image: "/images/cities/athens-urban-releaf-street.jpg"
imageAlt: "A wide avenue lined with mature trees in Athens, leading to a street with a yellow taxi and a city bus"
imageCredit: "Photo: Walter Martin on Unsplash (Unsplash License)"
imageCreditUrl: "https://unsplash.com/photos/a-street-lined-with-trees-and-a-bus-ULU64v8dUKY"
---

## Background

Athens is one of Europe's hottest capitals and a dense Mediterranean metropolis. The city already treats heat as a named, ranked hazard (see our [Chief Heat Officer case study](/case-studies/athens-greece)). What it lacked was a fine-grained, open picture of where trees are and which homes are far from them.

The **3-30-300 rule**, proposed by urban forester Cecil Konijnendijk, gives a simple test: every resident should see **3** trees from their home, school or workplace, live in a neighbourhood with at least **30%** tree canopy, and be no more than **300 m** from a public green space.

## The intervention

Athens was one of six pilot cities in **Urban ReLeaf**, an EU Horizon Europe project (grant 101086638) coordinated by IIASA. The Athens pilot was run by DAEM, the City of Athens' IT company, with the National Observatory of Athens, the research institute ICCS and the company CIBOS, through three campaigns:

- **Heat at street level:** 92 municipal cleaning workers carried wearable temperature and humidity sensors on their daily routes across all districts from June to September 2025, collecting more than 208,000 measurements of the heat outdoor workers actually face
- **Air quality monitoring** across the city
- **An updated city tree registry**, with residents recording trees in the free Urban ReLeaf Tree Registry app (in Greek and English). Across Athens and Mannheim, the two cities that piloted the app, almost 240 residents recorded more than 380 trees

On top of this, the project's Earth-observation partner CLS mapped the city's trees from very high resolution Pléiades and Pléiades Neo satellite imagery (acquired 2020 to 2023):

- a **tree canopy cover map at 1 m resolution**
- an **individual tree crown map**, one polygon per tree
- a **3-30-300 assessment** that gives every OpenStreetMap building within the city boundary a pass or fail on each part of the rule: at least three trees within 25 m, more than 30% canopy within 500 m, and a green-space entrance within 300 m on foot

In December 2026 all three layers were published on Zenodo under a CC BY 4.0 licence, together with the same layers for Cascais, Dundee, Mannheim, Riga and Utrecht.

Separately, a resident-led project in Kypseli, one of Athens' densest districts, ran mapping walks to record trees and empty plots against the same 3-30-300 rule, with a grant from the EU-funded IMPETUS citizen science programme (documented in 2024).

## Results

We counted the published Athens 3-30-300 file, which scores **86,419 buildings**:

| Part of the rule | Buildings that pass | Share |
|---|---|---|
| 3 trees within 25 m | 54,209 | 62.7% |
| 30% canopy within 500 m | 1,657 | 1.9% |
| Green-space entrance within 300 m on foot | 31,606 | 36.6% |
| All three | 961 | 1.1% |
| None of the three | 20,999 | 24.3% |

- **The 30% canopy target is the hardest gap.** Most buildings have a few trees nearby, but almost none sit in a neighbourhood with 30% canopy. Averaged across buildings, canopy within 500 m is about 10%.
- The Athens canopy map scored **98% overall accuracy** against 50 independently interpreted samples (92 to 100% across the six cities).
- Any planner, researcher or resident can now download the Athens files (a 2.0 MB GeoTIFF canopy map and a 29.3 MB GeoPackage of building scores) and open them in QGIS to see which blocks fail which part of the rule.
- Across the project, more than 3,800 residents took part, and citizen data fed into tree planting in Cascais, Riga's greening plan and Dundee's open space strategy. The project says the workers' heat data is helping Athens find where more shade, cooling or worker protection is needed. The published sources do not yet report a planning decision in Athens that used the 3-30-300 layer.

## Lessons

- **Open data turns a slogan into a checklist.** The 3-30-300 rule is easy to say and hard to measure. A building-level layer lets a city find exactly where the gaps are.
- **Satellites and citizens do different jobs.** Imagery gives full, consistent coverage; residents and outdoor workers add what satellites miss, such as tree condition and heat felt on the street.
- **Know the limits.** The tree crown layer has not yet been validated and should be treated as exploratory. The 3-30-300 layer counts trees within 25 m as a stand-in for "trees you can see", scores all OpenStreetMap buildings (not only homes), depends on how complete OpenStreetMap paths and park entrances are, and has not had dedicated validation. Its authors call the results indicative, not a precise picture of each resident's experience. The counts above are our own tally of the published file, not figures reported by the project.

## Sources

- Lhernould, A. et al. (2026). [Urban ReLeaf Tree Canopy Cover Maps: Athens, Cascais, Dundee, Mannheim, Riga and Utrecht](https://zenodo.org/records/25041749). Zenodo, CC BY 4.0.
- Building counts: Urban Climate Tools tally of `Urban_Releaf_Athens_3_30_300.gpkg` (fields `component_3`, `component_30`, `component_300`, `nb_comp_val`), 22 December 2026.
- Lhernould, A. et al. (2026). [3-30-300 Rule Assessment: Athens, Cascais, Dundee, Mannheim, Riga and Utrecht](https://zenodo.org/records/25042006). Zenodo, CC BY 4.0.
- Lhernould, A. et al. (2026). [Urban ReLeaf Individual Tree Crown Maps](https://zenodo.org/records/25041885). Zenodo, CC BY 4.0.
- Veeckman, C. et al. (2026). [The Urban ReLeaf Toolkit](https://doi.org/10.5281/zenodo.23797684), section 5.2 "Athens: learning from the people who work in the heat" and the Tree Registry and TRH sensor tool pages. Zenodo, CC BY-SA 4.0.
- Tsakanika, D. and Christantoni, I. (2025). [Athens Pilot Report (D4.4)](https://zenodo.org/records/18015409). Urban ReLeaf, Zenodo.
- CORDIS (22 October 2026). [Citizen science shapes policies supporting greener, fairer European cities](https://cordis.europa.eu/article/id/467926-citizen-science-shapes-policies-supporting-greener-fairer-european-cities)
- IMPETUS (2024). [3-30-300 Athens](https://impetus4cs.eu/3-30-300-athens/)
- CORDIS. [Urban ReLeaf project record](https://cordis.europa.eu/project/id/101086638) (coordinator IIASA, 2023 to 2026).
- Population: Hellenic Statistical Authority, 2021 census (Municipality of Athens), via [Wikipedia](https://en.wikipedia.org/wiki/Athens).
