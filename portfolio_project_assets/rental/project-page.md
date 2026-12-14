# Where to Buy a Short-Term Rental in Los Angeles: A ZIP-Code Return Analysis

**Course project · ECO3090, CUHK-Shenzhen · Spring 2025**
**Team project.** My part: all of the code, in Python: data cleaning, the yield calculation, the charts and the LSTM model.
Tools: Python (pandas, matplotlib/seaborn, scikit-learn, PyTorch) · Data: AllTheRooms, Zillow

## The question
Which Los Angeles ZIP codes give the best return on a 2-bedroom short-term rental?

## Data
- **AllTheRooms:** daily average nightly rate from April 30, 2022 to October 17, 2024, plus average occupancy and annual revenue per listing for 15 LA ZIP codes. That is 7,695 ZIP-day observations.
- **Zillow:** average price per square foot in each ZIP code.
- **Assumptions:** 2-bedroom units; property tax at 1.25% (the midpoint of the 1–1.5% range); straight-line depreciation over 27.5 years.

## Method
1. Estimated property value as price per sq ft × average listing size.
2. Calculated a yearly net yield: (occupancy × nightly rate × 365 − depreciation − property tax) ÷ property value.
3. Compared ZIP codes on property value against revenue, and tracked how yields changed from 2022 to 2024.
4. Tested whether an LSTM neural network could forecast yields.

## Findings
- **90069 (West Hollywood) is the clear winner.** It is the cheapest ZIP per square foot in the sample ($549) and has one of the highest nightly rates. Its estimated net yield was about 5–6% in every year from 2022 to 2024.
- **The most expensive areas are not the best investments.** Beverly Hills (90210) earns the most per listing ($44.1K a year), but at about $1.39M per property its net yield was only about 2% in 2023–24. Echo Park / Silver Lake (90026) has the highest price per square foot ($1,027) and one of the lowest yields, below zero in every year.
- **Most ZIPs barely cover holding costs.** Depreciation and property tax alone come to about 4.9% of property value a year. Using AllTheRooms' reported annual revenue per listing, which is more conservative than assuming the unit is booked all year, only 90069 clears that bar.
- **Returns improved over the period.** Net yields rose from 2022 to 2024 in 14 of the 15 ZIP codes.

**Recommendation:** Start with 90069. Treat Beverly Hills as an asset-appreciation play, not a cash-flow investment. Before buying anywhere, check local short-term rental rules and real operating costs (cleaning, management and platform fees), which this model leaves out.

## Forecasting: what didn't work, and why
I trained a 2-layer LSTM (PyTorch, 128 hidden units, 7-step input window, 100 epochs, 80/20 time split) to predict next-period yield.
- **It did not beat a simple average.** Test RMSE was 2.59 percentage points and test R² was −0.28, which means it predicted worse than the mean. Test loss also started rising after about 55 epochs, a sign of overfitting.
- **Diagnosis:** the training windows were built from data sorted only by date, so each 7-step window mixed different ZIP codes instead of following one ZIP over time. On top of that, the target mostly reflects day-to-day noise in nightly rates.
- **Next time:** build one sequence per ZIP code, compare against a seasonal-naive baseline, and use a smaller model with early stopping.

## Looking back
When I revisited this project for my portfolio, I found a unit error: occupancy went into the formula as a percentage (42) instead of a fraction (0.42). That inflated the original "ROI" figures by about 4.8 percentage points. The ranking of ZIP codes didn't change, so the original recommendation still holds. The yields shown here are recalculated with the fix.

## Charts
- `net_yield_heatmap.png`: Estimated net yield by ZIP and year (recalculated)
- `value_vs_revenue.png`: Property value vs. annual revenue, with the break-even line
- `original-cost-per-sqft-by-zip.png`: Price per square foot by ZIP (original analysis)
- `original-lstm-loss-curve.png`: LSTM training and test loss (original analysis)

## Data sources
- AllTheRooms short-term rental analytics: https://www.alltherooms.com/resources/?tab=insights
- Zillow home value data: https://www.zillow.com
