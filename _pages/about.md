---
layout: archive
title: "Zhigang Cao · 曹志刚"
permalink: /
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I study how lakes change over time at the Nanjing Institute of Geography and Limnology, Chinese Academy of Sciences. I combine satellite observations with field measurements to track water quality and understand how lakes respond to warming and human activity.

[Explore datasets](/datasets/){: .btn .btn--primary} [Browse tools](#tools){: .btn} [View publications](/publications/){: .btn}

<figure class="lake-figure"><img src="{{ site.baseurl }}/images/lake-colour-series.svg" alt="Annual dominant wavelength for lake LAKE_100, with gaps where observations are missing."><figcaption>Landsat lake colour, 1984–2021. Annual observations for one lake (LAKE_100) in the <a href="{{ site.baseurl }}/datasets/landsat-colour/">Figshare dataset</a>.</figcaption></figure>

## Research

My work spans [water-quality retrievals](/research/#water-quality), [long-term lake change](/research/#lake-change) and [lake responses to warming](/research/#warming).

<div class="lake-resources">
<section aria-labelledby="datasets"><h2 id="datasets">Datasets</h2>
{% include lake-products.html %}
</section>
<section aria-labelledby="tools"><h2 id="tools">Models &amp; tools</h2>
<div class="lake-products">
<article><h3><a href="https://github.com/zgcao/OCRT-Net">OCRT-Net</a></h3><p>Estimate chlorophyll-a, suspended matter and CDOM absorption from reflectance using a physics-guided neural network.</p><a href="https://doi.org/10.1016/j.infgeo.2026.100054">Model paper</a></article>
<article><h3><a href="https://github.com/zgcao/bst_oli">Landsat-8 chlorophyll-a model</a></h3><p>Apply a trained model to Rayleigh-corrected OLI reflectance. Includes Python retrieval code.</p></article>
<article><h3><a href="https://github.com/zgcao/Scripts_in_my_publications/tree/master/MODIS_RLand_ESR">MODIS suspended matter model</a></h3><p>Estimate suspended particulate matter from MODIS surface reflectance using released XGBoost weights and scalers.</p></article>
</div></section>
</div>

## Research updates

- **2026** · [Monthly water-quality records for 720 Chinese lakes](/datasets/clowp/)
- **2026** · [OCRT-Net model and publication](https://doi.org/10.1016/j.infgeo.2026.100054)
- **2025** · [How warming and declining water clarity affect lake mixing depth](https://doi.org/10.1016/j.scib.2025.08.011)
- **2025** · [Linking OLCI and VIIRS chlorophyll-a observations](https://doi.org/10.1016/j.watres.2024.122825)
- **2024** · [A decade of satellite chlorophyll-a observations across China](/datasets/viirs-chla/)
