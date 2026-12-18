
# RevenueIQ – E-Commerce Sales Prediction System

RevenueIQ is a Machine Learning-based E-Commerce Revenue Prediction application that estimates order revenue based on customer order details. It uses a trained Random Forest Regression model with a FastAPI backend and a modern, responsive frontend.

## 🚀 Live Application

**[Visit RevenueIQ](https://sales-prediction-system-woad.vercel.app/)**

## 📸 Application Preview

![RevenueIQ Application Preview](assets/application-preview.png)

## ✨ Features

- Predict estimated order revenue using Machine Learning.
- Interactive and responsive dashboard.
- Quantity and unit price input.
- Discount percentage selection.
- Product category selection.
- Region and payment method selection.
- Order date-based feature engineering.
- Real-time prediction through FastAPI.
- Display gross order value and discounted order value.
- Recent predictions interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Programming Language |
| Pandas | Data Manipulation |
| NumPy | Numerical Computing |
| Matplotlib & Seaborn | Data Visualization |
| Scikit-learn | Machine Learning |
| Random Forest Regressor | Revenue Prediction |
| FastAPI | Backend API |
| Pydantic | Input Validation |
| HTML, CSS, JavaScript | Frontend |
| Joblib | Model Serialization |
| Vercel | Deployment |

## 🤖 Machine Learning Workflow

1. Data Collection
2. Exploratory Data Analysis (EDA)
3. Data Cleaning and Preprocessing
4. Feature Engineering
5. Feature Selection
6. Train-Test Split
7. Feature Encoding using OneHotEncoder
8. Random Forest Regression
9. Model Evaluation
10. Model Serialization
11. FastAPI Integration
12. Web Application Deployment

## 📊 Model Input Features

The model uses the following features:

- Quantity
- Unit Price
- Discount
- Product Category
- Region
- Payment Method
- Order Year
- Order Month
- Order Day
- Order Day of Week
- Order Day of Year

## ⚙️ API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home / Frontend |
| GET | `/health` | API Health Check |
| POST | `/predict` | Revenue Prediction |
| GET | `/docs` | Swagger API Documentation |

## 📂 Project Structure

```text
SALES-PREDICTION-SYSTEM/
│
├── BasicUI/
├── DataAnalysisPart/
├── static/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── assets/
│   └── application-preview.png
│
├── E-CommerceSalesAnalytics.csv
├── ecommerce_revenue_model.pkl
├── main.py
├── model.ipynb
├── requirements.txt
├── runtime.txt
└── vercel.json
```

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/swopnil676/SALES-PREDICTION-SYSTEM.git

cd SALES-PREDICTION-SYSTEM
```

### 2. Create Virtual Environment

```bash
python -m venv venv
```

### 3. Activate Virtual Environment

**Windows PowerShell:**

```powershell
.\venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Run FastAPI Application

```bash
uvicorn main:app --reload
```

### 6. Access Application

- Frontend: http://127.0.0.1:8000/
- API Documentation: http://127.0.0.1:8000/docs
- Health Check: http://127.0.0.1:8000/health

## 🔮 Example Prediction Input

```json
{
    "quantity": 2,
    "unit_price": 999,
    "discount": 0.10,
    "product_category": "Electronics",
    "region": "North",
    "payment_method": "Card",
    "order_date": "2026-12-18"
}
```

## 🎯 Future Improvements

- Advanced model optimization and tuning.
- Sales analytics and visualization dashboard.
- Historical revenue analysis.
- Enhanced prediction monitoring.
- Improved deployment and scalability.

## 👨‍💻 Author

**Swopnil Biswas**

- GitHub: [@swopnil676](https://github.com/swopnil676)
- LinkedIn: [Swopnil Biswas](https://www.linkedin.com/in/swopnilbiswas/)

## ⭐ Support

If you find this project useful, please consider giving it a star ⭐ on GitHub.

---

**Built with Python, Machine Learning and FastAPI.**
