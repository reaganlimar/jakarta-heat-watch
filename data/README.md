# Data

Raw data is not in git (see `.gitignore`). Re-download it from the sources below.

## Landsat 8 (USGS Collection 2 Level-2, path 122 / row 064)

Download from [Microsoft Planetary Computer](https://planetarycomputer.microsoft.com/dataset/landsat-c2-l2) (no login) or [USGS EarthExplorer](https://earthexplorer.usgs.gov/) (free account).

| Year | Scene ID | Acquired |
|---|---|---|
| 2015 | `LC08_L2SP_122064_20150831_20200908_02_T1` | 2015-08-31 |
| 2020 | `LC08_L2SP_122064_20200913_20200919_02_T1` | 2020-09-13 |
| 2025 | `LC08_L2SP_122064_20250826_20250903_02_T1` | 2025-08-26 |

Bands used per scene: `SR_B4` (red), `SR_B5` (NIR), `SR_B6` (SWIR1), `ST_B10` (thermal), `QA_PIXEL` (cloud mask).

The 2020 scene is 13 Sep, not 28 Aug: the 28 Aug scene was mostly under cloud over Jakarta.

## Administrative boundaries

`idn_admin_boundaries.gdb.zip`: Indonesian administrative boundaries (Esri geodatabase). Source to be confirmed.
