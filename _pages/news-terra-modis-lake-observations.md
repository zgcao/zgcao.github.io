---
layout: single
title: "After Terra: Watching Lakes in the Post-MODIS Era"
permalink: /news/terra-modis-lake-observations/
author_profile: false
excerpt: "From two satellite views of Lake Hongze to a long-term lake record: what happens when MODIS can no longer make new observations?"
---

*4 December 2026 · LakeRSLab*

Over Lake Hongze, two satellites could pass within an hour of each other. One carried MODIS; the other carried VIIRS. From those near-simultaneous views of the same turbid lake, we asked a question that would matter long after either satellite was gone: could the two instruments tell us the same thing about the amount of suspended matter in the water? Comparing the overlapping observations helped us build a [record spanning 2002–2016](https://doi.org/10.1016/j.jag.2017.09.012). The MODIS instrument in that study flew on **Aqua**, not Terra.

On **1 December 2026**, NASA's [Terra satellite stopped collecting science observations](https://science.nasa.gov/blogs/science-news/2026/11/17/nasas-terra-mission-to-end/). The Terra MODIS archive remains available. Aqua still observes, but it [launched in 2002 and is already in extended operations](https://science.nasa.gov/mission/aqua/). We should use the overlap while it is available rather than wait for both MODIS instruments to stop. Once that overlap is gone, no amount of reprocessing can create a new pair of observations of the same lake on the same day.

### From one lake to hundreds

Hongze was a starting point. In [13 turbid lakes in eastern China](https://doi.org/10.1109/TGRS.2022.3220529), we used field measurements to test how the way we remove atmospheric effects from VIIRS imagery changes estimates of chlorophyll-a and suspended matter. At [Taihu and Chaohu](https://doi.org/10.1109/TGRS.2022.3224221), we compared what MODIS, VIIRS, GOCI and OLCI could tell us about floating algal blooms. We later used VIIRS to build [a decade of chlorophyll-a records for 217 large Chinese lakes]({{ '/datasets/viirs-chla/' | relative_url }}), and compared [VIIRS and OLCI reflectance and chlorophyll-a retrievals](https://doi.org/10.1016/j.watres.2024.122825) to see where the two sensors agreed and where they did not.

That work now has two public outputs. [CLOWP]({{ '/datasets/clowp/' | relative_url }}) provides monthly chlorophyll-a, suspended particulate matter and Secchi disk depth at 750 m for **720 lakes** from February 2012 to February 2025. [CLWC-375]({{ '/datasets/clwc-375/' | relative_url }}) focuses on water clarity, with monthly Secchi disk depth at 375 m for **767 lakes** over 2012–2025. These are VIIRS records, not a merged MODIS–VIIRS–OLCI product.

<figure style="margin: 1.6rem 0;">
  <img src="{{ '/images/news/lake-observation-continuity.svg' | relative_url }}" alt="Timeline showing the end of Terra MODIS observations and the overlapping records of VIIRS and Sentinel-3 OLCI, followed by three steps: match lake observations, validate against field measurements and test trends and breakpoints." width="1280" height="720" style="width:100%;height:auto;">
  <figcaption><strong>Lake observations beyond Terra MODIS.</strong> The timeline represents sensor-family coverage, not a merged lake product. Aqua MODIS is separate and remains active as of publication. After Suomi NPP stopped delivering data in November 2026, NOAA-20 and NOAA-21 continued VIIRS observations. <a href="https://www.nesdis.noaa.gov/news/update-4-cessation-of-suomi-national-polar-orbiting-partnership-s-npp-data-users-november-02-2026-1540-utc-and-decommissioning-issued-november-2-2026-1800-utc">NOAA update</a> · <a href="https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/copernicus/sentinel-3/sentinel-3c-returns-its-first-views-of-earth">ESA Sentinel-3 update</a></figcaption>
</figure>

### What has to carry over

VIIRS provides frequent, wide-swath observations. Sentinel-3 OLCI adds 300 m observations that can resolve more detail within a lake. Neither is a drop-in replacement for MODIS: they differ in the wavelengths they measure, the pixels they sample, and when they pass over a lake. Our next step is to use overlapping observations and field measurements to test which conclusions hold across sensors. Does a long-term trend persist? Does an apparent breakpoint move? Does a lake still cross the same water-quality threshold?

The MODIS archive gives us a rare view of how lakes have changed over more than two decades. The work of the post-MODIS era is to carry that record forward without letting a change in the instrument look like a change in the lake.

*(This news article was drafted and organized with AI assistance and is for general reference only. For scientific details and mission status, please consult the original publications and official sources below.)*

### References

**Research papers and data**

1. Cao, Z., et al. (2018). [Using VIIRS/NPP and MODIS/Aqua data to provide a continuous record of suspended particulate matter in a highly turbid inland lake](https://doi.org/10.1016/j.jag.2017.09.012). *International Journal of Applied Earth Observation and Geoinformation*.
2. Cao, Z., et al. (2022). [Evaluating and optimizing VIIRS retrievals of chlorophyll-a and suspended particulate matter in turbid lakes using a machine learning approach](https://doi.org/10.1109/TGRS.2022.3220529). *IEEE Transactions on Geoscience and Remote Sensing*.
3. Xue, K., et al. (2022). [Monitoring fractional floating algae cover over eutrophic lakes using multisensor satellite images: MODIS, VIIRS, GOCI, and OLCI](https://doi.org/10.1109/TGRS.2022.3224221). *IEEE Transactions on Geoscience and Remote Sensing*.
4. Cao, Z., et al. (2024). [A decade-long chlorophyll-a data record in lakes across China from VIIRS observations](https://doi.org/10.1016/j.rse.2023.113953). *Remote Sensing of Environment*.
5. Cao, Z., et al. (2025). [Seamless observations of chlorophyll-a from OLCI and VIIRS measurements in inland lakes](https://doi.org/10.1016/j.watres.2024.122825). *Water Research*.
6. Liu, M., et al. (2026). [A long-term VIIRS-derived dataset of chlorophyll-a, suspended particulate matter, and water clarity for lakes in China (2012–2025)](https://doi.org/10.1038/s41597-026-08669-z). *Scientific Data*. [CLOWP data archive](https://doi.org/10.57760/sciencedb.38119).
7. Chen, T., et al. (2026). [CLWC-375: A national-scale lake water clarity dataset for China derived from VIIRS 375-m observations (2012–2025)](https://doi.org/10.5194/essd-2026-314). *Earth System Science Data Discussions* (preprint).

**Official mission sources**

- NASA: [Terra end-of-science announcement](https://science.nasa.gov/blogs/science-news/2026/11/17/nasas-terra-mission-to-end/) and [Aqua mission status](https://science.nasa.gov/mission/aqua/).
- NOAA: [End of Suomi NPP data delivery and the NOAA-20/NOAA-21 transition](https://www.nesdis.noaa.gov/news/update-4-cessation-of-suomi-national-polar-orbiting-partnership-s-npp-data-users-november-02-2026-1540-utc-and-decommissioning-issued-november-2-2026-1800-utc).
- ESA: [Sentinel-3C first views and OLCI observations](https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/copernicus/sentinel-3/sentinel-3c-returns-its-first-views-of-earth).

[Explore CLOWP]({{ '/clowp-explorer/' | relative_url }}) · [Browse our lake datasets]({{ '/datasets/' | relative_url }}) · [Back to News]({{ '/news/' | relative_url }})
