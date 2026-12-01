---
layout: archive
title: "Zhigang Cao · 曹志刚"
hide_title: true
permalink: /
author_profile: false
wide: true
redirect_from:
  - /about/
  - /about.html
---

<div class="academic-hero">
  <div>
    <img class="academic-avatar" src="{{ site.baseurl }}/images/{{ site.author.avatar }}" alt="Portrait of Zhigang Cao" width="80" height="80">
    <h1>Zhigang Cao <span lang="zh">曹志刚</span></h1>
    <p class="academic-affiliation">Nanjing Institute of Geography and Limnology, Chinese Academy of Sciences</p>
    <p>I use satellite observations and field measurements to study how lake water quality and thermal structure change over time.</p>
    <p><a class="btn btn--primary" href="{{ site.baseurl }}/research/">Explore research</a> <a class="btn" href="{{ site.baseurl }}/publications/">Publications</a></p>
    <p class="academic-contact"><a href="mailto:{{ site.author.email }}">Email</a> · <a href="{{ site.author.googlescholar }}">Google Scholar</a> · <a href="{{ site.author.orcid }}">ORCID</a> · <a href="https://github.com/{{ site.author.github }}">GitHub</a></p>
  </div>
  <figure class="academic-hero-figure">
    <a href="{{ site.baseurl }}/research/#lake-change"><img src="{{ site.baseurl }}/images/grl-lake-map.webp" width="299" height="359" alt="Landsat trends in lake colour across China"></a>
    <figcaption>Lake colour across China, 1984–2021.<br><a href="https://doi.org/10.1029/2023GL103225">Cao et al. (2023), Fig. 1</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC</a></figcaption>
  </figure>
</div>

## Research

<div class="academic-grid">
  <article><h3><a href="{{ site.baseurl }}/research/#water-quality">Measuring lake water quality</a></h3><p>Retrieval algorithms and validation with field observations.</p></article>
  <article><h3><a href="{{ site.baseurl }}/research/#lake-change">Tracking long-term lake change</a></h3><p>Satellite records of chlorophyll-a, suspended matter and lake colour.</p></article>
  <article><h3><a href="{{ site.baseurl }}/research/#warming">Understanding lake responses to warming</a></h3><p>How warming and water clarity alter lake thermal structure.</p></article>
</div>

## Selected work

<div class="academic-grid">
  <article><h3><a href="https://doi.org/10.1029/2023GL103225">Changing lake colour across China</a></h3><p>Four decades of Landsat observations reveal regional differences in lake colour trends.</p></article>
  <article><h3><a href="{{ site.baseurl }}/datasets/clowp/">CLOWP dataset</a></h3><p>Monthly maps of chlorophyll-a, suspended matter and Secchi disk depth.</p></article>
  <article><h3><a href="https://github.com/zgcao/OCRT-Net">OCRT-Net</a></h3><p>A physics-guided model for retrieving optical water constituents.</p></article>
</div>

## News
{: #news}

{% include news-list.html limit=3 preview=true %}
<p><a href="{{ '/news/' | relative_url }}">View all news</a></p>

<details class="academic-resources" id="tools">
<summary>Browse datasets and model code</summary>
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
</details>

<section class="academic-fieldwork" aria-labelledby="fieldwork">
  <h2 id="fieldwork">Fieldwork</h2>
  <div class="academic-fieldwork-grid">
    <figure>
      <img src="{{ '/images/fieldwork-boat.webp' | relative_url }}" width="800" height="600" loading="lazy" alt="Researcher handling a floating measurement instrument aboard an inflatable boat">
      <figcaption>Preparing an instrument for lake measurements</figcaption>
    </figure>
    <figure>
      <img src="{{ '/images/fieldwork-floating-instrument.webp' | relative_url }}" width="800" height="600" loading="lazy" alt="Measurement instrument supported by three floats on a lake">
      <figcaption>Floating instrument deployed on the lake</figcaption>
    </figure>
    <figure>
      <img src="{{ '/images/fieldwork-sangmula-pass.webp' | relative_url }}" width="800" height="600" loading="lazy" alt="Researcher beside a vehicle below a mountain pass sign">
      <figcaption>Sangmula Pass · 5,566 m above sea level</figcaption>
    </figure>
  </div>
</section>
