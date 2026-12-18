# 🛒 E-Commerce Sales Analytics — Machine Learning Project

## 📌 Project Objective

The objective of this project is to analyze e-commerce sales data, perform data preprocessing and feature engineering, identify important features using statistical techniques, and develop machine learning models for sales-related prediction and analysis.

---

# 📂 Project Workflow

```text
E-Commerce Sales Analytics
│
├── 1. Import Libraries
│
├── 2. Load Dataset
│
├── 3. Basic Dataset Information
│
├── 4. Exploratory Data Analysis (EDA)
│
├── 5. Univariate Analysis
│
├── 6. Categorical Analysis
│
├── 7. Data Cleaning
│
├── 8. Feature Engineering
│
├── 9. Encoding
│
├── 10. Feature Scaling
│
├── 11. Pearson Correlation
│
├── 12. Chi-Square Test
│
├── 13. Feature Selection
│
├── 14. Train-Test Split
│
├── 15. Linear Regression
│
├── 16. Random Forest Regression
│
├── 17. Model Evaluation
│
├── 18. Model Comparison
│
└── 19. Final Conclusion
```

---

# 1. Import Libraries

Import the required Python libraries for:

* Data manipulation
* Data visualization
* Statistical analysis
* Feature preprocessing
* Machine learning
* Model evaluation

Main libraries:

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
```

Statistical libraries:

```python
from scipy.stats import pearsonr
from scipy.stats import chi2_contingency
```

---

# 2. Load Dataset

Load the E-Commerce Sales Analytics CSV file into a Pandas DataFrame.

```python
df = pd.read_csv("E-Commerce Sales Analytics.csv")
```

The dataset contains information related to:

* Orders
* Products
* Pricing
* Discounts
* Regions
* Payment methods
* Delivery
* Customer ratings
* Revenue

---

# 3. Basic Dataset Information

Understand the basic structure of the dataset.

Perform:

```python
df.shape
df.head()
df.info()
df.describe()
df.isnull().sum()
df.duplicated().sum()
```

### Objective

Identify:

* Number of rows and columns
* Feature names
* Data types
* Missing values
* Duplicate records
* Statistical distribution of numerical features

---

# 4. Exploratory Data Analysis — EDA

Perform an overall analysis of the dataset.

### Questions to investigate:

1. What is the overall revenue distribution?
2. Which product categories generate the highest revenue?
3. Which regions generate the highest sales?
4. How does quantity affect revenue?
5. Does discount affect revenue?
6. Is there a relationship between delivery time and customer rating?
7. Which payment method is most frequently used?

Use visualizations such as:

```text
Histogram
Box Plot
Bar Plot
Scatter Plot
Count Plot
Correlation Heatmap
```

---

# 5. Univariate Analysis

Analyze numerical variables individually.

### Revenue

Study:

* Revenue distribution
* Minimum revenue
* Maximum revenue
* Mean revenue
* Outliers

### Quantity

Study the distribution of items purchased per order.

### Unit Price

Analyze the distribution of product prices.

### Discount

Analyze the discount distribution.

### Customer Rating

Analyze customer rating distribution.

---

# 6. Categorical Analysis

Analyze categorical variables.

### Product Category

Determine:

> Which product category is most frequently purchased and which generates the most revenue?

### Region

Determine:

> Which region contributes the most to sales?

### Payment Method

Determine:

> Which payment method is most commonly used?

Possible features:

```python
cat_features = [
    'product_category',
    'region',
    'payment_method'
]
```

---

# 7. Data Cleaning

Clean the dataset before applying machine learning.

### 7.1 Missing Values

Check:

```python
df.isnull().sum()
```

Handle missing values appropriately.

### 7.2 Duplicate Values

Check:

```python
df.duplicated().sum()
```

Remove duplicates if necessary.

### 7.3 Data Types

Check:

```python
df.dtypes
```

Convert `order_date` into a datetime format.

---

# 8. Feature Engineering

Create useful features from the existing dataset.

## 8.1 Date Features

Extract:

```text
Year
Month
Day
Day of Week
```

from:

```text
order_date
```

Example:

```python
df_cleaned['year'] = df_cleaned['order_date'].dt.year
df_cleaned['month'] = df_cleaned['order_date'].dt.month
df_cleaned['day'] = df_cleaned['order_date'].dt.day
df_cleaned['day_of_week'] = df_cleaned['order_date'].dt.dayofweek
```

## 8.2 Revenue-Related Features

Investigate relationships between:

```text
quantity
unit_price
discount
revenue
```

Before using these features for prediction, verify whether `revenue` is directly calculated from them to avoid target leakage.

---

# 9. Encoding

Convert categorical features into numerical form so that machine learning algorithms can process them.

Possible categorical features:

```text
product_category
region
payment_method
```

Possible techniques:

```text
One-Hot Encoding
Label Encoding
```

Example:

```text
region
   ↓
region_north
region_south
region_east
region_west
```

---

# 10. Feature Scaling

Scale numerical features when required.

Possible numerical features:

```text
quantity
unit_price
discount
delivery_days
customer_rating
```

Use:

```python
from sklearn.preprocessing import StandardScaler
```

Scaling is particularly useful for algorithms that are sensitive to feature magnitude.

---

# 11. Pearson Correlation Analysis

### Problem 1 — Numerical Feature Relationship

> Determine which numerical features have the strongest linear relationship with `revenue`.

Selected features:

```python
selected_features = [
    'quantity',
    'unit_price',
    'discount',
    'delivery_days',
    'customer_rating'
]
```

Target:

```text
revenue
```

Use:

```python
pearsonr()
```

Interpretation:

```text
+1 → Strong positive relationship
 0 → No linear relationship
-1 → Strong negative relationship
```

Rank the features according to their correlation with revenue.

---

# 12. Chi-Square Test

### Problem 2 — Categorical Feature Relationship

> Determine whether categorical features have a statistically significant relationship with different revenue groups.

Categorical features:

```python
cat_features = [
    'product_category',
    'region',
    'payment_method'
]
```

Since `revenue` is numerical, divide it into groups:

```text
Revenue
   ↓
Low
Medium-Low
Medium-High
High
```

Then create a contingency table and apply:

```python
chi2_contingency()
```

Use:

```python
alpha = 0.05
```

Decision:

```text
p-value < 0.05
        ↓
Reject Null
        ↓
Keep Feature

p-value ≥ 0.05
        ↓
Fail to Reject Null
        ↓
Consider Dropping Feature
```

---

# 13. Feature Selection

Select the most useful features for machine learning based on:

* Pearson correlation
* Chi-Square test
* Domain relevance
* Feature importance
* Data quality

### Problem 3 — Feature Selection

> Identify the features that provide the most useful information for predicting e-commerce revenue.

Create a final feature list containing the selected numerical and encoded categorical features.

---

# 14. Train-Test Split

Divide the dataset into training and testing sets.

```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)
```

Here:

```text
80% → Training
20% → Testing
```

Target:

```text
revenue
```

---

# 15. Linear Regression

## Problem 4 — Sales Revenue Prediction

**Type:** Regression

> Predict the revenue generated by an e-commerce order using available order, product, pricing, discount, customer, and delivery features.

Target:

```text
revenue
```

Train:

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)
```

Generate predictions:

```python
y_pred = model.predict(X_test)
```

---

# 16. Random Forest Regression

## Problem 5 — Non-Linear Revenue Prediction

**Type:** Regression

> Predict e-commerce revenue using a Random Forest model and determine whether it performs better than Linear Regression.

```python
from sklearn.ensemble import RandomForestRegressor

model = RandomForestRegressor(
    random_state=42
)

model.fit(X_train, y_train)

y_pred = model.predict(X_test)
```

---

# 17. Model Evaluation

Evaluate the regression models using:

```text
MAE
MSE
RMSE
R² Score
```

Use:

```python
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)
```

### Problem 6 — Model Performance

> Determine how accurately the trained machine learning models can predict e-commerce revenue.

---

# 18. Model Comparison

Compare:

```text
Linear Regression
        ↓
Random Forest Regression
```

Optionally include:

```text
Decision Tree
Gradient Boosting
```

Compare using:

| Model             | MAE | RMSE | R² |
| ----------------- | --: | ---: | -: |
| Linear Regression |   — |    — |  — |
| Random Forest     |   — |    — |  — |
| Decision Tree     |   — |    — |  — |
| Gradient Boosting |   — |    — |  — |

### Problem 7 — Best Model

> Determine which regression model provides the best revenue prediction performance.

---

# 🔥 Additional ML Problems

These can be treated as separate ML problems or future extensions of the project.

## Problem 8 — High-Value Order Classification

**Type:** Classification

> Predict whether an order is a high-value order or a normal-value order.

Create:

```python
df_cleaned['high_value_order']
```

Example:

```text
0 → Normal Order
1 → High-Value Order
```

The threshold can be based on the 75th percentile of revenue.

Target:

```text
high_value_order
```

---

## Problem 9 — Customer Rating Prediction

**Type:** Regression

> Predict the customer rating of an order using delivery time, product category, discount, region, quantity, and payment method.

Target:

```text
customer_rating
```

Potential features:

```text
delivery_days
product_category
discount
quantity
region
payment_method
```

---

## Problem 10 — Delivery Performance Classification

**Type:** Classification

> Predict whether an order will have fast or slow delivery based on product, region, order, and customer-related information.

Create:

```python
delivery_status
```

Example:

```text
0 → Fast Delivery
1 → Slow Delivery
```

Target:

```text
delivery_status
```

---

## Problem 11 — Product Category Prediction

**Type:** Multiclass Classification

> Predict the product category of an order using available order characteristics such as price, quantity, discount, region, and payment method.

Target:

```text
product_category
```

Example classes:

```text
Electronics
Clothing
Home
Beauty
...
```

---

## Problem 12 — Customer Segmentation

**Type:** Unsupervised Learning / Clustering

> Group customers or orders into different segments based on their purchasing behavior.

Possible variables:

```text
quantity
unit_price
discount
revenue
customer_rating
delivery_days
```

Algorithm:

```text
K-Means Clustering
```

Possible segments:

```text
Low-value
Medium-value
High-value
```

---

# 🔥 Problem 13 — Feature Importance

After training Random Forest:

```python
model.feature_importances_
```

Determine:

> Which features contribute most to predicting e-commerce revenue?

Example output:

```text
Feature              Importance
--------------------------------
unit_price             0.32
quantity               0.27
discount               0.15
delivery_days          0.10
customer_rating        0.08
...
```

---

# 🧠 Final Problem Statement

The complete project can be summarized as:

> **Analyze e-commerce sales data, identify important factors affecting sales revenue, perform statistical feature selection, and develop machine learning models to predict revenue and derive useful business insights.**

---

# 🎯 Recommended Primary ML Problems

For the main notebook, keep the focus on these three:

### 1. Revenue Prediction

```text
Regression
Target → revenue
```

### 2. High-Value Order Prediction

```text
Classification
Target → high_value_order
```

### 3. Customer Segmentation

```text
Clustering
Target → None
```

This gives you experience with all three major ML approaches:

```text
             E-Commerce Data
                    │
        ┌───────────┼───────────┐
        ↓           ↓           ↓
   Regression  Classification  Clustering
        │           │           │
      Revenue   High-Value    Customer
    Prediction     Order      Segments
```

# ⚠️ Important Data Leakage Check

Before building the revenue model, verify whether:

```text
revenue
```

is directly calculated using:

```text
quantity
unit_price
discount
```

If so, using those variables to predict revenue may cause **target leakage** and produce an artificially high model score.

For a meaningful ML project, decide whether the goal is:

```text
Predict revenue BEFORE the sale
```

or:

```text
Explain/reconstruct revenue AFTER the sale
```

These are different problems.
