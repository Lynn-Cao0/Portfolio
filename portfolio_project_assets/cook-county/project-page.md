# Predicting Home Values for the Cook County Assessor

**Course project · FIN 550 Big Data Analytics, University of Illinois Urbana-Champaign · Fall 2026 · Individual project**
Tools: R (xgboost, ranger, glmnet, ggplot2) · Data: course-provided Cook County Assessor's Office property data (50,000 past sales; 10,000 homes to value)

## What this is
A machine-learning model that estimates residential property values for the Cook County Assessor's Office. I compared four approaches against a simple linear baseline, chose gradient boosting, used it to value 10,000 homes, and wrote a one-page memo for a non-technical audience on how far the model can be trusted.

## What I did
- **Explored the data.** Sale prices are strongly right-skewed. Most missing values are structural (for example, no garage means no garage details). Sales that were not at arm's length sell far below market.
- **Prepared features.** About 50 inputs per home: size, age, rooms, location, local economics, and the Assessor's certified building and land estimates. Missing categories became their own "NONE" level. The few missing numeric values were filled with the median and flagged.
- **Handled location carefully.** There are about 845 neighborhoods, so I encoded each one as its median log sale price, pulled toward the township median when a neighborhood has few sales. I computed this inside each training fold only, so the held-out data never leaked into training.
- **Compared models fairly.** I used the same 5-fold cross-validation for every model: intercept only, linear regression, LASSO, random forest and gradient boosting. I also tried boosting on log prices. It did not lower the error in dollars, so I kept the dollar model.
- **Delivered predictions.** I refit the chosen model on all 50,000 sales and valued 10,000 homes. Automated checks confirmed one value per home, no missing values, and no negative values.

## Results
| Model | Cross-validated error (RMSE) | vs. baseline |
|---|---|---|
| Linear regression (baseline) | $186,616 | (baseline) |
| LASSO | $123,200 | −34% |
| Random forest | $112,231 | −40% |
| **Gradient boosting (chosen)** | **$108,957** | **−42%** |

- Root mean squared error weighs big misses on expensive homes heavily. For a typical home, the median error is $34,196 and the median percentage error is about 16%.
- The most important input is the Assessor's own certified building estimate.

## Limitations and recommendation
The model pulls values toward the middle:

| | Average sale price | Model estimate | Baseline estimate |
|---|---|---|---|
| Most expensive 10% of homes | $980,947 | $917,064 | $757,948 |
| Cheapest 10% of homes | $33,136 | $60,215 | $107,910 |

Because the model leans on the Office's existing estimates, its errors tend to follow theirs. **My recommendation:** use the model to check current estimates, not to replace field review. Send homes at the low and high ends of the price range to manual review first. Tax bills follow assessed values, so overvaluing cheap homes means their owners pay more than their fair share.

## Figure
- `model-comparison.png`: Cross-validated error of the baseline and three models

## Files
- `property_price_model.Rmd`: Full R Markdown code (runs in about 5 minutes; the course data is not included)
