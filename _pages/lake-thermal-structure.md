---
layout: archive
title: "Global lake thermal structure"
permalink: /datasets/lake-thermal-structure/
author_profile: false
wide: true
product_id: lake-thermal-structure
---
{% assign product = site.data.lake_products[page.product_id] %}
**{{ product.summary }}**

[View dataset on Figshare](https://doi.org/{{ product.doi }}){: .btn .btn--primary}

## What is included?

The archive contains five CSV files with lake characteristics, observed trends, and simulations from the *Science Bulletin* study. The trend table contains Sen's slopes for mixed-layer depth, metalimnion thickness, Secchi depth and meteorological variables. The projection tables contain 2021–2100 results from random forest and FLake.

## Data, paper and code

[Dataset record and citation](https://doi.org/{{ product.doi }}) · DOI {{ product.doi }}

[{{ product.paper }}](https://doi.org/{{ product.paper_doi }}) · *{{ product.journal }}*

[Analysis code](https://github.com/zgcao/lakeThermalStratification) · [Browse all datasets](/datasets/)
