---
title: " Notes on RMSE and MAE Errors from this week"
date: 2026-11-04
summary: "A few notes on what finally clicked about different types of errors when applying them to my models."
category: Learning
---

This week I spent less time simply calculating RMSE and MAE and more time understanding what these error metrics actually represent. The biggest shift was realizing that they are not just numerical measurements of prediction accuracy. They are different ways of evaluating how far a model’s predictions deviate from actual values, with RMSE placing greater emphasis on larger errors.


## The part that clicked

MAE stands for Mean Absolute Error and RMSE is Root Mean Squared Error and these are two ways to measure how machine learning models make predictions. MAE calculates the average absolute difference between actual and predicted values, while RMSE squared the errors before averaging (larger margin for mistake). Both are useful to highlight different aspects of a model. MAE provides straightforward understanding with regular differences whereas RMSE helps identify if a model makes large errors. Using both of these measurements helps in the project when comparing different modeling and regressions such as linear, quadratic, or exponential curves to determine the most accurate model.

## When I use RMSE vs. MAE

- MAE when I want to understand how far my predicted swim times are from actual race times on average.
- RMSE when I want to place greater emphasis on larger prediction errors.
- Both metrics when I want to compare the accuracy and consistency of different regression models.

I tend to reach for MAE when interpreting prediction accuracy, while RMSE helps me identify models that produce unusually large errors. Understanding the distinction has made it easier to evaluate my models more effectively.