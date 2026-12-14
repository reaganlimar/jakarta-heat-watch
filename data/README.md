# Data sources

All data is kept out of git (see `.gitignore`). Re-download it using the information below.

## 1. Landsat 8 imagery (surface temperature, vegetation, built-up)

- **Product:** Landsat 8 OLI/TIRS, Collection 2, Level-2 (surface reflectance and surface temperature)
- **Provider:** USGS / NASA Landsat program
- **Footprint:** WRS-2 path 122, row 064 (covers Jakarta)
- **Download used:** Microsoft Planetary Computer, collection `landsat-c2-l2`, which mirrors the USGS data and needs no login. The original USGS LandsatLook / EarthExplorer links also work but require a free USGS EROS account.
  - Planetary Computer: https://planetarycomputer.microsoft.com/dataset/landsat-c2-l2
  - USGS EarthExplorer: https://earthexplorer.usgs.gov/

| Year | Scene ID | Acquired | Catalog cloud (scene) | Cloud/shadow over Jakarta (from QA_PIXEL, worst city) |
|---|---|---|---|---|
| 2015 | `LC08_L2SP_122064_20150831_20200908_02_T1` | 2015-08-31 | 2.9% | 2.6% |
| 2020 | `LC08_L2SP_122064_20200913_20200919_02_T1` | 2020-09-13 | 27.5% | 7.0% |
| 2025 | `LC08_L2SP_122064_20250826_20250903_02_T1` | 2025-08-26 | not in catalog check | 5.2% |

All three scenes are from the dry season (late Aug to mid Sep), so the years are comparable.

**Why 13 Sep 2020 and not 28 Aug 2020:** the 28 Aug scene reports only 3.8% scene cloud, but the clouds sit over Jakarta: 37-79% of the land in each city was cloud or shadow (only 53 of 264 kelurahan were usable). The 13 Sep scene has a worse scene-wide figure but is almost clear over Jakarta. Always check cloud over the study area, not the catalog number. The 28 Aug 2020 files, if still in `data/`, are not used.

### Files per scene

| File suffix | Band | Used for |
|---|---|---|
| `_SR_B4.TIF` | Red | NDVI |
| `_SR_B5.TIF` | Near infrared | NDVI, NDBI |
| `_SR_B6.TIF` | Shortwave infrared 1 | NDBI |
| `_ST_B10.TIF` | Surface temperature (thermal) | Land surface temperature |
| `_QA_PIXEL.TIF` | Quality flags | Cloud and shadow mask |

### Scale factors (Collection 2 Level-2)

- Surface reflectance: `DN * 0.0000275 - 0.2`
- Surface temperature: `DN * 0.00341802 + 149.0` gives Kelvin; subtract 273.15 for °C

## 2. Administrative boundaries

- **File:** `idn_admin_boundaries.gdb.zip` (Esri file geodatabase of Indonesian administrative boundaries)
- **Source:** to be confirmed. The filename follows the Indonesia administrative boundary dataset naming used on the Humanitarian Data Exchange (https://data.humdata.org/), but this has not been verified. Fill in the exact provider, URL and download date here.
- **Status:** not yet inspected. Still to check: which admin levels it contains (province, kabupaten/kota, kecamatan, kelurahan) and whether DKI Jakarta can be subset from it.
