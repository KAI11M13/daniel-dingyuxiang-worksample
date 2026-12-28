# Demand forecasting: Iowa liquor purchases

**Business need:** Forecast weekly bottle purchases by store and category, so replenishment can be planned.

![Star schema](images/00_star_schema.png)

## Findings

* The warehouse holds 4,305,455 purchase lines, and every cleaned source line matches one fact record.
* Three simple baselines were compared over 12 validation weeks. The four-week average had the lowest weighted error (WAPE), at 63.3%, against 75.4% for the same week last year and 77.1% for last week.
* The baseline sets the bar for later models. Forecasting models are outside this folder.

## Contents

* [01-fetch-data.ipynb](01-fetch-data.ipynb): download from the official data portal
* [sql](sql/): loading, quality profiling and cleaning
* [warehouse](warehouse/): dimensions, fact table, weekly table and validation
* [02-features-and-baselines.ipynb](02-features-and-baselines.ipynb): features and baseline comparison, with notes in Chinese

**Data:** Iowa Liquor Sales, Iowa Data Hub, CC BY 4.0, January 2025 to September 2026.
**Role:** Group project.
**Source:** [Full repository](https://github.com/KAI11M13/ba13ft-pal-2610Group1)
