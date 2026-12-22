---
city: "Athens"
country: "Greece"
continent: "Europe"
lat: 37.9838
lng: 23.7275
title: "Three Trees, 30% Canopy, 300 Metres: Testing Every Athens Building Against the 3-30-300 Rule"
tagline: "Satellite canopy maps, citizen tree data and an open building-by-building greening check"
themes: [green, heat, data]
toolsUsed: ["qgis", "tree-equity-score"]
population: "643,000 (municipality, 2021 census)"
year: 2026
impact: "Urban ReLeaf released a 1 m tree canopy map and a building-level 3-30-300 assessment for Athens as open data under CC BY 4.0 in December 2026; the canopy maps scored 92 to 100% overall accuracy across the six pilot cities in independent validation."
statValue: "1 m"
statLabel: "open tree canopy map, CC BY 4.0"
---

## Background

Athens is one of Europe's hottest and most densely built capitals, and many neighbourhoods have little tree cover. The city already treats heat as a named, ranked hazard (see our [Chief Heat Officer case study](/case-studies/athens-greece)). What it lacked was a fine-grained, open picture of where trees are and which homes are far from them.

The **3-30-300 rule**, proposed by urban forester Cecil Konijnendijk, gives a simple test: every resident should see **3** trees from their home, school or workplace, live in a neighbourhood with at least **30%** tree canopy, and be no more than **300 m** from a public green space.

## The intervention

Athens was one of six pilot cities in **Urban ReLeaf**, an EU Horizon Europe project (grant 101086638) coordinated by IIASA. The Athens pilot was run by the City of Athens' IT company DAEM with the National Observatory of Athens and other partners, through three campaigns:

- **Heat discomfort:** municipal street cleaners wore heat sensors during their summer shifts, recording what outdoor workers actually experience
- **Air quality monitoring** across the city
- **An updated city tree registry**, built with citizen input

On top of this, the space company CLS mapped the city's trees from very high resolution Pléiades and Pléiades Neo satellite imagery (acquired 2020 to 2023):

- a **tree canopy cover map at 1 m resolution**
- an **individual tree crown map**, one polygon per tree
- a **3-30-300 assessment** that gives every OpenStreetMap building in Athens a pass or fail on each part of the rule: at least three trees within 25 m, more than 30% canopy within 500 m, and a green-space entrance within 300 m on foot

In December 2026 all three layers were published on Zenodo under a CC BY 4.0 licence, together with the same layers for Cascais, Dundee, Mannheim, Riga and Utrecht.

Separately, a resident-led project in Kypseli, one of Athens' densest districts, ran mapping walks in 2024 to record trees and empty plots against the same 3-30-300 rule, with funding from the EU IMPETUS citizen science programme.

## Results

- The canopy maps were checked against stratified random samples. Overall accuracy ranged from **92% (Dundee, Utrecht) to 100% (Mannheim)** across the six cities.
- Any planner, researcher or resident can now download the Athens files (a 2.0 MB GeoTIFF canopy map and a 29.3 MB GeoPackage of building scores) and open them in QGIS to see which blocks fail which part of the rule.
- Across the project, more than 3,800 residents took part, and citizen data fed into tree planting in Cascais, Riga's greening plan and Dundee's open space strategy. The published sources do not yet report a planning decision in Athens that used the 3-30-300 layer.

## Lessons

- **Open data turns a slogan into a checklist.** The 3-30-300 rule is easy to say and hard to measure. A building-level layer lets a city find exactly where the gaps are.
- **Satellites and citizens do different jobs.** Imagery gives full, consistent coverage; residents and outdoor workers add what satellites miss, such as tree condition and heat felt on the street.
- **Know the limits.** The tree crown layer has not yet been validated and should be treated as exploratory. The 3-30-300 layer uses tree counts as a stand-in for "trees you can see", and its data-quality note says it has not had dedicated validation.

## Sources

- Lhernould, A. et al. (2026). [Urban ReLeaf Tree Canopy Cover Maps: Athens, Cascais, Dundee, Mannheim, Riga and Utrecht](https://zenodo.org/records/25041749). Zenodo, CC BY 4.0.
- Lhernould, A. et al. (2026). [3-30-300 Rule Assessment: Athens, Cascais, Dundee, Mannheim, Riga and Utrecht](https://zenodo.org/records/25042006). Zenodo, CC BY 4.0.
- Lhernould, A. et al. (2026). [Urban ReLeaf Individual Tree Crown Maps](https://zenodo.org/records/25041885). Zenodo, CC BY 4.0.
- Tsakanika, D. and Christantoni, I. (2025). [Athens Pilot Report (D4.4)](https://zenodo.org/records/18015409). Urban ReLeaf, Zenodo.
- CORDIS (22 October 2026). [Citizen science shapes policies supporting greener, fairer European cities](https://cordis.europa.eu/article/id/467926-citizen-science-shapes-policies-supporting-greener-fairer-european-cities)
- IMPETUS (2024). [3-30-300 Athens](https://impetus4cs.eu/3-30-300-athens/)
- Population: Hellenic Statistical Authority, 2021 census (Municipality of Athens).
