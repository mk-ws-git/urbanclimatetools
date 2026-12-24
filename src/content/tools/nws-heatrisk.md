---
title: "NWS HeatRisk"
tagline: "Seven-day forecast of heat-health risk for every location in the contiguous US, on a 0–4 scale"
category: heat
tags: [heat, health, forecast, early-warning, gis, united-states]
license: Free-to-use
homepage: "https://www.wpc.ncep.noaa.gov/heatrisk/"
difficulty: beginner
startWith: place
lastUpdated: "2026"
featured: false
published: "2027-01-26"
dataInputs: ["Location (map, or the GIS service for your own maps)"]
outputs: ["Daily heat-risk level (0–4) for the next seven days", "Map layers via a GIS REST service and the National Digital Forecast Database", "Guidance on who is most at risk at each level"]
---

## Overview

HeatRisk is the US National Weather Service's forecast of how dangerous the coming heat is for health. Each place gets a daily level from 0 to 4 (green, yellow, orange, red, magenta) for every 24-hour period in the next seven days. Each level comes with protection advice and a note on which groups are most at risk.

Its key idea is that "dangerous" depends on place and time of year. A level is based on how unusual the forecast is for that location and date. Unusual heat means the warmest 5% of temperatures there, and both daytime highs and overnight lows count. NWS also uses CDC heat-health data to set the levels. So a temperature that is routine in a hot city can rate as high risk in a cooler one.

## Key features

- Seven-day daily forecast for the contiguous United States, built on the NWS national gridded forecast
- Thresholds specific to each location and date, using both high and low temperatures, with humidity approximated from temperature and dew point
- An interactive map viewer, plus a GIS REST image service and National Digital Forecast Database grids that cities can pull into their own dashboards
- Used in the West since 2014, and expanded to the whole contiguous US in 2024

## Limitations

- It has been an **experimental** product. NWS extended its experimental comment period through 30 September 2026, and we could not confirm whether it has since become operational.
- It supplements, and does not replace, official NWS heat watches, warnings and advisories.
- It covers the contiguous US only. Alaska, Hawaii and the territories are not included.
- It is a forecast, not a record. For past heat-related emergency visits, use state health department data. CDC's Heat & Health Tracker, which once combined both, has carried a "no longer being maintained" notice since mid-2025.

## Who it's for

US emergency managers, public health staff and city heat officers deciding when to open cooling centres or trigger a heat plan, and anyone building a local heat dashboard.

## Getting started

Open the [HeatRisk viewer](https://www.wpc.ncep.noaa.gov/heatrisk/) and click a location for its seven-day outlook. To add the layer to your own map, use the [GIS REST service](https://mapservices.weather.noaa.gov/experimental/rest/services/NWS_HeatRisk/ImageServer). [Understanding HeatRisk](https://www.wpc.ncep.noaa.gov/heatrisk/understanding.html) explains each level.

**Sources:** [WPC: HeatRisk overview](https://www.wpc.ncep.noaa.gov/heatrisk/overview.html); [NWS public notice: updated HeatRisk, experimental period extended (2026)](https://www.weather.gov/media/notification/pdf_2026/pns24-31_Updated_HeatRisk_ExtExp2026_aab.pdf); [Fast Company: "CDC's Heat and Health Tracker website says it's no longer being maintained" (20 June 2025)](https://www.fastcompany.com/91355598/extreme-heat-wave-warning-cdc-tracker-website-not-maintained).
