from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from datetime import date
import pandas as pd
import joblib
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles


# Model Storage
ml_model = {} #{"model":"ecommerce_revenue_model.pkl"}


# Load ML Model
@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        ml_model['model'] = joblib.load('ecommerce_revenue_model.pkl')
        print("E-Commerce Revenue Model Loaded Successfully!")
    except Exception as e:
        print(f"Model Loading Error: {e}")
        raise RuntimeError("Failed to load ML model") from e

    yield
    ml_model.clear()


# FastAPI Application
app = FastAPI(
    title="E-Commerce Revenue Prediction",
    description="Machine Learning Based Revenue Prediction API",
    version="1.0.0",
    lifespan=lifespan
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# The only columns that user will see and provide inputs.
class OrderInput(BaseModel):
    quantity: int = Field(gt=0, le=1000)
    unit_price: float = Field(gt=0)
    discount: float = Field(ge=0, le=1)
    product_category: str = Field(min_length=1)
    region: str = Field(min_length=1)
    payment_method: str = Field(min_length=1)
    order_date: date
 

# Home Route
@app.get("/api")
def home():
    return {
        "message": "E-Commerce Revenue Prediction API is running",
        "docs": "/docs"
    }



@app.post("/predict")
def predict_revenue(data: OrderInput):

    try:
        order_date = pd.Timestamp(data.order_date)

        input_data = pd.DataFrame([{
            "quantity": data.quantity,
            "unit_price": data.unit_price,
            "discount": data.discount,
            "product_category": data.product_category,
            "region": data.region,
            "payment_method": data.payment_method,
            "order_year": order_date.year,
            "order_month": order_date.month,
            "order_day": order_date.day,
            "order_dayofweek": order_date.dayofweek,
            "order_dayofyear": order_date.dayofyear
        }])

        prediction = ml_model["model"].predict(input_data)[0]

        return {
            "predicted_revenue": round(float(prediction), 2)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


app.mount("/",StaticFiles(directory="static", html=True), name="static")