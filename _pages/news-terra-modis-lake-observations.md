---
layout: single
title: "A decade of VIIRS lake water colour research: towards continuous observations in the post-MODIS era"
permalink: /news/terra-modis-lake-observations/
author_profile: false
excerpt: "From water colour signal evaluation in Lake Hongze to multi-sensor continuity, nationwide open datasets and native 375 m imagery: a decade of VIIRS research on inland lakes."
---

*4 December 2026 · Updated 23 December 2026 · LakeRSLab*

Lakes connect terrestrial water and biogeochemical cycles. Their optical properties respond to warming, hydrological change, nutrient inputs and human activities, making satellite observations an important means of documenting how lake ecosystems evolve over time. For more than two decades, the Moderate Resolution Imaging Spectroradiometer (MODIS) aboard Terra and Aqua has provided a foundation for frequent, long-term water colour observations. But the satellites will not last forever. On [1 December 2026, Terra ceased collecting science observations](https://science.nasa.gov/blogs/science-news/2026/11/17/nasas-terra-mission-to-end/), while [Aqua](https://science.nasa.gov/mission/aqua/) remains in extended operations.

The Visible Infrared Imaging Radiometer Suite (VIIRS) is an important instrument for carrying that legacy forward. Wide-swath observations and daily global coverage make it well suited to long-term lake monitoring, but operational ocean colour products were originally developed for ocean waters. Inland lakes present a different optical challenge: phytoplankton, suspended sediments and dissolved organic matter interact, while atmospheric scattering and nearby land complicate the signal received by a satellite.

Over the past decade, our research has followed this challenge from a single turbid lake to a national-scale monitoring framework. We have evaluated satellite reflectance, developed retrieval algorithms, tested continuity across satellite generations, constructed open water quality records, and explored the potential of VIIRS's native 375 m imagery bands. Together, these studies provide a scientific foundation for continuous lake observations in the post-MODIS era.

<figure style="margin: 1.6rem 0;">
  <a href="{{ '/images/news/viirs-research-roadmap-en.svg' | relative_url }}"><img src="{{ '/images/news/viirs-research-roadmap-en.svg' | relative_url }}" alt="Four stages of VIIRS lake remote sensing: reflectance and retrieval, sensor continuity, national-scale long-term records, and finer spatial observations." width="1600" height="680" loading="lazy" style="width:100%;height:auto;"></a>
  <figcaption><strong>Figure 1.</strong> A decade of VIIRS lake water colour research, 2016–2026. The four stages connect quantitative retrieval, sensor continuity, national datasets and fine-resolution monitoring.</figcaption>
</figure>

## 1. Starting with the water colour signal

The first challenge was to establish whether VIIRS could reliably observe optically complex inland waters. At Lake Hongze, a highly turbid shallow lake, we developed a red-band algorithm using field measurements and VIIRS imagery to estimate suspended particulate matter (SPM). The [2016 study](https://doi.org/10.11972/j.issn.1001-9014.2016.04.014) showed that VIIRS could reproduce spatial and temporal patterns of suspended sediments in these conditions.

We next extended the assessment to turbid lakes across eastern China. By comparing four atmospheric correction processors, we found that the Multi-Sensor Level-1 to Level-2 (MSL12) approach performed comparatively well for these waters. Propagating errors from water-leaving reflectance into conventional water quality algorithms, however, revealed substantial uncertainties.

A [multi-output deep neural network](https://doi.org/10.1109/TGRS.2022.3220529) was subsequently developed to retrieve chlorophyll-a (Chl-a) and SPM together. The 2022 study reported mean retrieval uncertainties of approximately 28% for Chl-a and 20% for SPM, an improvement over the earlier approaches evaluated in these lakes. The method enabled the generation of water quality maps for large lakes in eastern China spanning 2012–2020.

<figure style="margin: 1.6rem 0;">
  <a href="{{ '/images/news/viirs-eastern-lakes.webp' | relative_url }}"><img src="{{ '/images/news/viirs-eastern-lakes.webp' | relative_url }}" alt="Satellite-derived spatial maps and histograms of long-term mean and variability of chlorophyll-a and suspended particulate matter in eastern China's large lakes." width="2000" height="1381" loading="lazy" style="width:100%;height:auto;"></a>
  <figcaption><strong>Figure 2.</strong> Spatial distributions of multi-year mean Chl-a and SPM and their variability for 61 large lakes in eastern China, 2012–2020 (Cao et al., 2022).</figcaption>
</figure>

## 2. From one satellite to several: maintaining a continuous record

Producing a reliable estimate from one sensor is only the beginning. When sensors differ in their spectral responses, resolution and viewing conditions, the continuity of the resulting environmental record must itself be tested.

At Lake Hongze, we compared almost simultaneous observations from MODIS aboard Aqua and VIIRS aboard Suomi-NPP during 2012–2015. The comparison involved Rayleigh-corrected reflectance and derived SPM for matched observations separated by no more than one hour. The sensors captured similar spatial patterns of suspended matter, and their time series generally agreed during the overlap. A combined 2002–2016 SPM record demonstrated the potential for VIIRS to extend the MODIS observations in this turbid lake ([Cao et al., 2018](https://doi.org/10.1016/j.jag.2017.09.012)).

<figure style="margin: 1.6rem 0;">
  <a href="{{ '/images/news/viirs-hongze-matchups.webp' | relative_url }}"><img src="{{ '/images/news/viirs-hongze-matchups.webp' | relative_url }}" alt="Near-synchronous MODIS Aqua and VIIRS Suomi-NPP imagery, suspended particulate matter maps and pixel-by-pixel comparisons in Lake Hongze." width="1824" height="2000" loading="lazy" style="width:100%;height:auto;"></a>
  <figcaption><strong>Figure 3a.</strong> Near-synchronous MODIS/Aqua and VIIRS/Suomi-NPP observations of Lake Hongze: spatial patterns and pixel-level comparison of suspended particulate matter.</figcaption>
</figure>

<figure style="margin: 1.6rem 0;">
  <a href="{{ '/images/news/viirs-hongze-timeseries.webp' | relative_url }}"><img src="{{ '/images/news/viirs-hongze-timeseries.webp' | relative_url }}" alt="Four location-specific Lake Hongze suspended particulate matter time series from MODIS and VIIRS with the overlap period highlighted by the two lines." width="1800" height="1737" loading="lazy" style="width:100%;height:auto;"></a>
  <figcaption><strong>Figure 3b.</strong> MODIS–VIIRS suspended particulate matter records at four locations in Lake Hongze, 2002–2016 (Cao et al., 2018).</figcaption>
</figure>

As the Sentinel-3 Ocean and Land Colour Instrument (OLCI) became available, we extended the approach to another complementary pair of sensors. A [2025 study](https://doi.org/10.1016/j.watres.2024.122825) evaluated VIIRS and OLCI reflectance and Chl-a retrievals across diverse Chinese lakes. Reflectance correlations exceeded 0.90 in more than 200 large lakes; satellite-derived Chl-a patterns were broadly consistent, with differences of approximately 20%. Using OLCI, the study also mapped Chl-a in 681 lakes larger than 10 km², improving coverage of smaller and medium-sized lakes.

VIIRS's broad swath and OLCI's finer spatial sampling offer complementary capabilities. Their agreement supports the prospect of a coordinated observing system, while remaining differences need to be tested before interpreting spliced time series as ecological change.

## 3. From individual lakes to national-scale observations

China's lakes span diverse climates and optical conditions, from turbid shallow lakes in the eastern plains to deep, clear plateau lakes. A retrieval model designed for a single lake cannot simply be transferred to all of them.

We developed a [VIIRS-based deep learning algorithm](https://doi.org/10.1016/j.rse.2023.113953) covering approximately three orders of magnitude in Chl-a concentration. It was used to construct a 2012–2021 water colour record for 217 lakes larger than 50 km². This record revealed marked geographical differences: Chl-a was generally lower in western plateau lakes and higher in the east, and the 10-year trends differed regionally, with increases in the East China Plain and decreases on the Tibetan Plateau. These contrasting trajectories emphasize the importance of investigating water quality responses within their environmental settings.

We subsequently standardized atmospheric correction, quality control, parameter retrieval and monthly compositing in a common processing framework. The resulting **China Lake Optical Water Properties (CLOWP)** dataset covers 720 Chinese lakes larger than 10 km², providing Chl-a, SPM and Secchi disk depth at 750 m resolution from February 2012 to February 2025. Published in [Scientific Data](https://doi.org/10.1038/s41597-026-08669-z), the dataset enables joint analysis of multiple indicators on a consistent spatial and temporal basis.

<figure style="margin: 1.6rem 0;">
  <a href="{{ '/images/news/viirs-clowp-national.webp' | relative_url }}"><img src="{{ '/images/news/viirs-clowp-national.webp' | relative_url }}" alt="National maps of mean and standard deviation of chlorophyll-a, suspended particulate matter and Secchi disk depth for 720 Chinese lakes, 2012–2025." width="1963" height="2000" loading="lazy" style="width:100%;height:auto;"></a>
  <figcaption><strong>Figure 4.</strong> Multi-year mean and standard deviation of Chl-a, SPM and Secchi disk depth across 720 Chinese lakes from the CLOWP dataset (Liu et al., 2026).</figcaption>
</figure>

## 4. From 750 m to 375 m: resolving finer lake features

The conventional 750 m ocean colour bands of VIIRS impose limitations near lake boundaries and in narrow bays. Its 375 m imagery bands offer a smaller spatial footprint, but retrieving accurate water colour information from them requires appropriate atmospheric correction.

Using the MSL12 mixed-resolution near-infrared and shortwave-infrared correction scheme, we recovered reflectance directly from the native I1 band at 638 nm and developed a water clarity retrieval. The resulting **CLWC-375** dataset, published in [Earth System Science Data](https://doi.org/10.5194/essd-18-9785-2026), provides monthly water clarity maps for 767 Chinese lakes larger than 10 km² from February 2012 to February 2025. Independent validation yielded a multiplicative mean absolute error of 1.40 and a bias of 0.95.

<figure style="margin: 1.6rem 0;">
  <a href="{{ '/images/news/clwc-375-native-resolution.webp' | relative_url }}"><img src="{{ '/images/news/clwc-375-native-resolution.webp' | relative_url }}" alt="Comparison of normalized water-leaving radiance from the 750 m M-bands and the native 375 m I1 band over representative Chinese lakes." width="1435" height="1994" loading="lazy" style="width:100%;height:auto;"></a>
  <figcaption><strong>Figure 5.</strong> The greater spatial detail of native VIIRS I1 (375 m) compared with the 750 m moderate-resolution bands across contrasting Chinese lake types (Chen et al., 2026).</figcaption>
</figure>

The finer observations better resolve shoreline geometry and within-lake gradients. CLWC-375 also documents heterogeneous long-term changes: the pixel-pooled average water clarity increased by 0.28 m per decade, but 234 of the 767 lakes had negative trends. These results reinforce the value of lake-specific monitoring rather than relying solely on regional averages. The single-band method has limitations in very clear lakes, which remain an important target for further development. [Read the dedicated CLWC-375 research story](/news/clwc-375-water-clarity/).

## Looking ahead: lake observations beyond MODIS

A decade of work on VIIRS has taken us from the optical signal itself to multi-sensor continuity, nationwide multi-parameter records and native 375 m observations. The open CLOWP and CLWC-375 datasets provide a reference for investigating changes in lake ecosystems, assessing eutrophication and understanding responses to climate and human activity.

After [Suomi-NPP stopped delivering data in November 2026](https://www.nesdis.noaa.gov/news/update-4-cessation-of-suomi-national-polar-orbiting-partnership-s-npp-data-users-november-02-2026-1540-utc-and-decommissioning-issued-november-2-2026-1800-utc), NOAA-20 and NOAA-21 continue VIIRS observations. Together with Sentinel-3 OLCI, geostationary ocean colour instruments and emerging hyperspectral sensors, these observations create opportunities for more frequent and spatially detailed monitoring. Future work will focus on cross-platform calibration, physically informed retrieval models and coordinated observations that retain comparable ecological information across sensors.

MODIS leaves behind an irreplaceable archive. The challenge now is to extend its ecological record while improving the detail with which we observe lakes, without mistaking changes in the observing system for changes in the lakes themselves.

*(This news article was drafted and organized with AI assistance and is for general reference only. Please consult the original publications and official mission information for scientific details.)*

## Publications and open data

1. Cao et al. (2016). [Remote estimation of suspended matters concentrations using VIIRS in Lake Hongze, China](https://doi.org/10.11972/j.issn.1001-9014.2016.04.014). *Journal of Infrared and Millimeter Waves*, 35, 462–469.
2. Cao et al. (2018). [Using VIIRS/NPP and MODIS/Aqua data to provide a continuous record of suspended particulate matter in a highly turbid inland lake](https://doi.org/10.1016/j.jag.2017.09.012). *International Journal of Applied Earth Observation and Geoinformation*, 64, 256–265.
3. Cao et al. (2022). [Evaluating and optimizing VIIRS retrievals of chlorophyll-a and suspended particulate matter in turbid lakes using a machine learning approach](https://doi.org/10.1109/TGRS.2022.3220529). *IEEE Transactions on Geoscience and Remote Sensing*, 60, 4211417.
4. Cao et al. (2024). [A decade-long chlorophyll-a data record in lakes across China from VIIRS observations](https://doi.org/10.1016/j.rse.2023.113953). *Remote Sensing of Environment*, 301, 113953. [Open data](/datasets/viirs-chla/).
5. Cao et al. (2025). [Seamless observations of chlorophyll-a from OLCI and VIIRS measurements in inland lakes](https://doi.org/10.1016/j.watres.2024.122825). *Water Research*, 270, 122825.
6. Liu et al. (2026). [A long-term VIIRS-derived dataset of chlorophyll-a, suspended particulate matter, and water clarity for lakes in China (2012–2025)](https://doi.org/10.1038/s41597-026-08669-z). *Scientific Data*, 13, 1855. [CLOWP data](https://doi.org/10.57760/sciencedb.38119).
7. Chen et al. (2026). [CLWC-375: a national-scale lake water clarity dataset in China derived from VIIRS 375 m observations (2012–2025)](https://doi.org/10.5194/essd-18-9785-2026). *Earth System Science Data*, 18, 9785–9808. [CLWC-375 data](https://doi.org/10.57760/sciencedb.31441).

[Explore CLOWP](/clowp-explorer/) · [Browse our lake datasets](/datasets/) · [Back to News](/news/)
