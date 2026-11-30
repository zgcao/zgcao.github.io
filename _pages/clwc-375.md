---
layout: archive
title: "CLWC-375 · Lake water clarity across China"
permalink: /datasets/clwc-375/
author_profile: false
wide: true
product_id: clwc-375
---
{% assign product = site.data.lake_products[page.product_id] %}
**{{ product.summary }}**

[View dataset on ScienceDB](https://doi.org/{{ product.doi }}){: .btn .btn--primary}

## What is included?

CLWC-375 provides monthly maps of Secchi disk depth (Zsd, in metres) for 767 Chinese lakes larger than 10 km². The maps are derived from Suomi-NPP VIIRS imagery and stored as monthly NetCDF4 files on a 375 m grid.

Use the maps to compare water clarity within lakes, across regions, or over time. For joint analysis of chlorophyll-a, suspended particulate matter, and Secchi disk depth, see the [750 m CLOWP product](/datasets/clowp/).

## Data and citation

[Dataset record and citation](https://doi.org/{{ product.doi }}) · ScienceDB · DOI {{ product.doi }}

Chen, T., Cao, Z., Wang, M., Jiang, L., Shen, M., Liu, D., and Duan, H. [{{ product.paper }}](https://doi.org/{{ product.paper_doi }}) · *{{ product.journal }}*

[Browse all datasets](/datasets/)
