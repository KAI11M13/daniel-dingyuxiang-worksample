# Customer conversion: Taobao purchase prediction and recommendations

**Business need:** Find which shoppers are likely to buy next, and which categories to show them.

**[Open the project page](https://kai11m13.github.io/daniel-dingyuxiang-worksample/work-samples/customer-conversion-taobao/)**

## Findings

* Items added to cart were bought within six days 12.1% of the time, against 1.5% for items only viewed.
* Ten recommended categories per user covered 40.4% of next-day category purchases, against 35.3% when ranked by views.
* The top 10% of users by model score contained 17.6% of next-day buyers, against 16.2% for a recent-purchase rule. LightGBM and logistic regression performed about the same.

## Contents

* [index.html](index.html): project page with charts
* [code](code/): loading, cleaning, features, model and recommendation test, with notes in Chinese

Place `UserBehavior.csv` in the working folder, create `data/`, then run the scripts in order. Script 04 takes the argument `测试` to score the test day. Requires duckdb, lightgbm, scikit-learn and numpy.

**Data:** Public Alibaba Tianchi dataset, 25 November to 3 December 2017. 39,983,579 sampled events from 395,092 users.
**Role:** Independent project, June to August 2026. The original files were lost, so the figures come from a December 2026 rerun on a fresh 40% sample of users.
