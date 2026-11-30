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

**New dataset** · [CLWC-375 lake water clarity](/datasets/clwc-375/) · 767 Chinese lakes, monthly at 375 m.

<figure class="grl-feature">
<h2>Changing lake colour across China</h2>
<div class="grl-panels">
<div><h3>Landsat observations · 1984–2021</h3><a href="{{ site.baseurl }}/images/grl-lake-map.webp"><img src="{{ site.baseurl }}/images/grl-lake-map.webp" width="299" height="359" alt="Map of dominant-wavelength trends across five Chinese lake regions. Blue marks shifts to shorter wavelengths, red to longer wavelengths and grey marks non-significant trends."></a></div>
<div><h3>Proposed regional mechanisms</h3><img src="{{ site.baseurl }}/images/grl-lake-processes.svg" width="360" height="358" alt="Western plateau lakes: wetter conditions and meltwater may increase inflow and dilute lake water. Eastern shallow lakes: greener watersheds may reduce particle inputs and weaker winds may reduce sediment resuspension."></div>
</div>
<figcaption>Of the 2,550 lakes examined, 68% shifted toward shorter dominant wavelengths. The same direction of colour change can reflect different processes in plateau and lowland lakes.<br>Map cropped from Fig. 1; mechanisms adapted from Fig. 4c of <a href="https://doi.org/10.1029/2023GL103225">Cao et al. (2023), <i>Geophysical Research Letters</i></a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC</a> · <a href="{{ site.baseurl }}/datasets/landsat-colour/">Explore the data</a></figcaption>
</figure>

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
