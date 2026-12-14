# Jakarta Heat Watch

Where is Jakarta getting hotter? A QGIS project using Landsat 8 for 2015, 2020 and 2025.

- **Cartographic modeling:** land surface temperature, built-up (NDBI) and vegetation (NDVI) overlaid into a 0-100 heat risk score ([`qgis/heat_risk_model.model3`](qgis/heat_risk_model.model3)).
- **Spatial-temporal modeling:** the same model for each year, plus change maps and per-kelurahan statistics.

```
score = 100 * (0.50 * temperature + 0.25 * built-up + 0.25 * (1 - vegetation))
```

## Files

| Path | Content |
|---|---|
| `outputs/jakarta_heat_watch.qgs` | QGIS project with styled layers and print layouts |
| `outputs/geojson/kelurahan_heat.geojson` | 264 kelurahan with all statistics, for the dashboard |
| `outputs/rasters/` | LST, NDVI, NDBI, score, class and change rasters (30 m) |

Data sources: [data/README.md](data/README.md).

## Findings

- The city did not get uniformly hotter: 69% of kelurahan have a lower score in 2025 than in 2015.
- Hottest in 2025: Kampung Rawa, Kalianyar, Kayu Manis, Pisangan Baru.
- Biggest increases: Kalisari, Srengseng Sawah, Meruya Selatan, Jagakarsa.

## Limits

One date per year, so scores are relative within each date. Weights are a judgement call.
