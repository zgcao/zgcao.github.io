---
layout: archive
title: "Annual chlorophyll-a in large Chinese lakes"
permalink: /datasets/viirs-chla/
author_profile: false
wide: true
product_id: viirs-chla
---

{% assign product = site.data.lake_products[page.product_id] %}
**{{ product.summary }}**

[Download from {{ product.archive }}](https://doi.org/{{ product.doi }}){: .btn .btn--primary}

## What is included?

Ten annual rasters contain mean chlorophyll-a concentration (µg/L) derived from Suomi NPP VIIRS for lakes larger than 50 km² in China. The archive provides one GeoTIFF per year. Select an individual year to examine spatial patterns or download the series for interannual comparisons.

Each raster represents an annual average. Seasonal peaks and short-lived blooms require observations at a finer time scale.


## Citation and related publication

Use the citation supplied by [{{ product.archive }} for this version](https://doi.org/{{ product.doi }}). Dataset DOI **{{ product.doi }}**.

[{{ product.paper }}](https://doi.org/{{ product.paper_doi }}). *{{ product.journal }}*.

[Browse all datasets](/datasets/)
