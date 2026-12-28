# Customer conversion: Taobao user behavior

**Business need:** See where shoppers drop off between click and purchase, and which customer groups to target.

**[Read the report](report.pdf)** (in Chinese)

## Findings from the first version

The full project samples 40 million of roughly 100 million events. The published report and the figures below come from the first version, which used 100,000 events from 983 users.

| Step | Events | Share of clicks |
|---|---|---|
| Clicks | 89,665 | 100% |
| Favorites or cart adds | 8,190 | 9.13% |
| Purchases | 2,101 | 2.34% |

* The largest drop is between click and favorite or cart.
* Activity peaks around noon and from 21:00 to 22:00.
* Customers were split into four groups by recency and frequency. The high-value group is 11.18% of customers.

**Data:** Public Alibaba Tianchi dataset, 25 November to 3 December 2017.
**Role:** Independent project.
**Source:** [Full repository](https://github.com/KAI11M13/alibaba-tianchi-tbcustomerbehavior)
