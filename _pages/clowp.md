---
layout: archive
title: "CLOWP · China Lake Optical Water Properties"
permalink: /datasets/clowp/
author_profile: false
wide: true
product_id: clowp
---
{% assign product = site.data.lake_products[page.product_id] %}
**{{ product.summary }}**

[View dataset on ScienceDB](https://doi.org/{{ product.doi }}){: .btn .btn--primary}

[Open CLOWP Explorer]({{ "/clowp-explorer/" | relative_url }}){: .btn .btn--primary}

## What is included?

Monthly VIIRS composites provide three measurements for lakes across China.

| Variable | Unit | Interpretation |
| --- | --- | --- |
| Chlorophyll-a concentration | µg/L | A proxy for phytoplankton biomass |
| Suspended particulate matter | mg/L | Concentration of particles suspended in the water |
| Secchi disk depth | m | Water clarity expressed as a visibility depth |

The 750 m grids support comparisons within a lake and across seasons. Clouds, ice and quality screening leave gaps in coverage. Mask missing values before calculating spatial or temporal averages. Download the monthly NetCDF files and metadata from ScienceDB.

## Data and paper

[Dataset record and citation](https://doi.org/{{ product.doi }}) · ScienceDB · DOI {{ product.doi }}

[{{ product.paper }}](https://doi.org/{{ product.paper_doi }}) · *{{ product.journal }}*

[VIIRS processing scripts](https://github.com/zgcao/CLWOP) · [Browse all datasets](/datasets/)
