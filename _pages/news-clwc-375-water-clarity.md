---
layout: single
title: "A clearer view of China’s lakes in the post-MODIS era"
permalink: /news/clwc-375-water-clarity/
author_profile: false
excerpt: "At native VIIRS 375 m resolution, CLWC-375 tracks monthly water clarity across 767 Chinese lakes over 13 years."
---

*22 December 2026 · Research news*

For more than two decades, the MODIS instruments aboard Terra and Aqua have helped us observe how lakes change across seasons and years. With Terra’s scientific observations now ended and Aqua approaching the end of its mission, maintaining this long record has become a pressing challenge. We need satellite observations that are frequent enough to capture lake dynamics and fine enough to distinguish changes within individual lakes.

The Visible Infrared Imaging Radiometer Suite (VIIRS) offers a route towards that goal. Its wide swath allows daily global coverage, and its record extends back to 2012. Yet most inland-water products have relied on the 750 m moderate-resolution bands. A single pixel can contain both land and water in smaller lakes and along irregular shorelines. The native 375 m imagery bands reduce pixel area by 75%, but their potential for quantitative water-quality monitoring has been constrained by the difficulty of atmospheric correction over optically complex waters.

Our new study, published in *Earth System Science Data*, presents **CLWC-375**, a national-scale lake water clarity dataset providing monthly Secchi disk depth (SDD) maps for 767 Chinese lakes larger than 10 km² from February 2012 to February 2025. It demonstrates how VIIRS's native imagery resolution can contribute to continuing inland-water observations beyond MODIS.

## Seeing the lake more clearly

Water clarity influences the underwater light environment, aquatic primary production and habitat availability. It responds to changes in phytoplankton, suspended sediments and dissolved substances, making it a useful indicator of lake ecosystem conditions.

Using a mixed-resolution atmospheric correction approach that combines near-infrared and shortwave-infrared information, we retrieved water-leaving reflectance from the native VIIRS I1 band at 638 nm. Drawing on 954 field measurements from 74 lakes across China’s five lake regions, we obtained 905 valid satellite–field matchups and used 271 for independent validation. The retrieval model achieved a multiplicative mean absolute error of 1.40 and a multiplicative bias of 0.95, outperforming two existing approaches on this validation dataset.

<figure style="margin: 1.6rem 0;">
  <img src="{{ '/images/news/clwc-375-validation.webp' | relative_url }}" alt="Four panels comparing the CLWC-375 Secchi disk depth retrieval model with field measurements and two existing algorithms." width="1730" height="1329" loading="lazy" style="width:100%;height:auto;">
  <figcaption>Figure 1. Model development and validation of VIIRS 375 m water clarity retrievals, compared with two existing algorithms.</figcaption>
</figure>

The spatial improvement is especially evident in complex lake environments. Across lakes such as Taihu, Hongze, Chaohu, Qinghai and Nam Co, native 375 m imagery reveals finer shoreline features, bays and spatial gradients than the 750 m observations. The monthly record also captures seasonal contrasts in six representative lakes, including the relatively clear central waters of Lake Taihu during summer.

<figure style="margin: 1.6rem 0;">
  <img src="{{ '/images/news/clwc-375-native-resolution.webp' | relative_url }}" alt="VIIRS imagery and water-leaving radiance at 750 m and native 375 m for seven Chinese lakes." width="1435" height="1994" loading="lazy" style="width:100%;height:auto;">
  <figcaption>Figure 2. Comparison of the spatial detail captured by VIIRS 750 m and native 375 m imagery bands in lakes with contrasting optical properties.</figcaption>
</figure>

<figure style="margin: 1.6rem 0;">
  <img src="{{ '/images/news/clwc-375-seasonal-clarity.webp' | relative_url }}" alt="Seasonal mean Secchi disk depth maps for Chagan, Nam Co, Bosten, Qinghai, Poyang and Taihu." width="1435" height="1134" loading="lazy" style="width:100%;height:auto;">
  <figcaption>Figure 3. Multi-year mean water clarity in six lakes in January, April, July and October. Ice-covered periods have no valid retrievals.</figcaption>
</figure>

## How has water clarity changed across China?

During ice-free months, plateau lakes in western and southwestern China were generally clearer than lakes in the eastern and northeastern plains. Over the 13-year study period, the pixel-pooled mean Secchi disk depth increased by 0.28 m per decade, with stronger aggregate increases on the Yunnan–Guizhou and Tibetan plateaus and in Inner Mongolia–Xinjiang.

Individual lakes tell a more varied story. Of the 767 lakes examined, 533 showed positive trends and 234 negative trends. Lakes becoming clearer and more turbid were interspersed along the middle and lower Yangtze River. This geographical variation underlines the need to move beyond national averages when assessing lake conditions and designing management strategies.

<figure style="margin: 1.6rem 0;">
  <img src="{{ '/images/news/clwc-375-trends.webp' | relative_url }}" alt="Map of increasing and decreasing lake-level Secchi disk depth trends across China from 2012 to 2025." width="1198" height="1368" loading="lazy" style="width:100%;height:auto;">
  <figcaption>Figure 4. Lake-level water clarity trends from 2012 to 2025, expressed in metres per decade. Symbol size represents lake area.</figcaption>
</figure>

## Towards continuous observations beyond MODIS

The current archive is based on Suomi-NPP VIIRS. Its red-band approach is well suited to many optically complex lakes but tends to underestimate transparency in very clear waters, where the water-leaving signal at 638 nm is weak. Combining high-resolution imagery with the spectral information in the 750 m bands is a promising next step.

The processing approach also provides a starting point for extending the record with NOAA-20 and NOAA-21 VIIRS observations. After cross-platform calibration and validation, coordinated observations could help capture shorter-lived changes driven by extreme weather, sediment resuspension or ecological processes. The published monthly dataset already provides a foundation for studying seasonal and long-term changes in lake ecosystems and for supporting more targeted lake management.

All four figures are reproduced from the open-access study under the [CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/).

**Paper:** Chen et al. (2026). [CLWC-375: a national-scale lake water clarity dataset in China derived from VIIRS 375 m observations (2012–2025)](https://doi.org/10.5194/essd-18-9785-2026). *Earth System Science Data*, 18, 9785–9808.

**Data:** [Download CLWC-375 from ScienceDB](https://doi.org/10.57760/sciencedb.31441) · [Dataset overview](/datasets/clwc-375/)

[← All news](/news/)
