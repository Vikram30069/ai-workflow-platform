from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import students, inquiries, ml_models, assistant
from .database import engine, Base
from .models import student, inquiry

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Workflow Intelligence Platform API",
    description="Backend API for the educational SaaS platform.",
    version="1.0.0"
)

# CORS configuration
origins = [
    "http://localhost:3000", # Next.js local dev
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Workflow Intelligence Platform API"}

# Include routers
app.include_router(students.router, prefix="/api/v1/students", tags=["students"])
app.include_router(inquiries.router, prefix="/api/v1/inquiries", tags=["inquiries"])
app.include_router(ml_models.router, prefix="/api/v1/ml", tags=["machine-learning"])
app.include_router(assistant.router, prefix="/api/v1/chat", tags=["assistant"])
