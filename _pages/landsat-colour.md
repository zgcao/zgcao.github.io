---
layout: archive
title: "Four decades of lake colour across China"
permalink: /datasets/landsat-colour/
author_profile: false
wide: true
product_id: landsat-colour
---

{% assign product = site.data.lake_products[page.product_id] %}
**{{ product.summary }}**

[Download from {{ product.archive }}](https://doi.org/{{ product.doi }}){: .btn .btn--primary}

## What is included?

The archive contains annual dominant wavelength (nm) derived from Landsat, lake centroid metadata and lake-level trend estimates. Use the lake identifiers to connect the time-series columns to the centroid records. Empty entries indicate missing observations.

<figure class="lake-figure"><img src="{{ site.baseurl }}/images/lake-colour-series.svg" alt="Annual dominant wavelength for lake LAKE_100, with gaps where observations are missing."><figcaption>Landsat lake colour, 1984–2021. Annual observations for one lake (LAKE_100) in the <a href="{{ site.baseurl }}/datasets/landsat-colour/">Figshare dataset</a>.</figcaption></figure>

Download `Dominant_wavelength_time_series.csv` for the annual observations and `MK_trend_wavelength.csv` for trend estimates. Dominant wavelength describes the apparent colour of the water. Interpreting its changes requires additional evidence on water constituents.


## Citation and related publication

Use the citation supplied by [{{ product.archive }} for this version](https://doi.org/{{ product.doi }}). Dataset DOI **{{ product.doi }}**.

[{{ product.paper }}](https://doi.org/{{ product.paper_doi }}). *{{ product.journal }}*.

[Browse all datasets](/datasets/)
