# 🚀 Educational AI Workflow Intelligence Platform
> A production-grade, multi-tenant SaaS platform that optimizes operational workflows, tracks student analytics, and predicts dropout risks for educational/coaching institutes, academies, and tuition centers.

---

## 🧭 Table of Contents
1. [System Design & Architecture](#-system-design--architecture)
2. [Tech Stack](#-tech-stack)
3. [Repository Structure](#-repository-structure)
4. [Core Features](#-core-features)
5. [Installation & Local Setup](#-installation--local-setup)
6. [API Documentation](#-api-documentation)
7. [AI & ML System](#-ai--ml-system)
8. [Data & Streaming Pipeline](#-data--streaming-pipeline)
9. [Deployment & Production Scaling](#-deployment--production-scaling)

---

## 🏗️ System Design & Architecture

The platform follows a scalable, event-driven, microservices-style architecture designed to support high-throughput, multi-branch, and multi-tenant scenarios. 

```mermaid
graph TD
    %% Frontend / User Layer
    subgraph Client Layer [Frontend Client]
        FE[Next.js 15 App / React / Tailwind]
    end

    %% API Layer
    subgraph API Layer [Backend Services]
        BE[FastAPI App / REST endpoints]
        JWT[JWT Authentication / RBAC]
        DB[(PostgreSQL Database)]
        Cache[(Redis Cache)]
    end

    %% Streaming & Pipeline Layer
    subgraph Event Pipeline [Real-Time Event Architecture]
        Prod[Kafka Event Producer]
        Kafka{Apache Kafka Cluster}
        Spark[PySpark Streaming Engine]
        S3[(AWS S3 Data Lake)]
    end

    %% AI Pipeline
    subgraph Intelligence Layer [AI / ML Systems]
        XGB[XGBoost Dropout Predictor]
        Lang[LangChain / OpenAI RAG Assistant]
        VDB[(Vector Database support)]
    end

    %% Data Connections
    FE <-->|REST API / JSON| BE
    BE <--> JWT
    BE <-->|Read/Write| DB
    BE <-->|Read/Write| Cache
    
    %% Real-time Event Streaming
    FE -->|User Activity / Events| Prod
    Prod -->|Stream Events| Kafka
    Kafka -->|Process Streaming| Spark
    Spark -->|Batch Archive| S3
    Spark -->|Update Analytics| DB

    %% AI Integrations
    BE <-->|Inference Request| XGB
    BE <-->|RAG Query / Context| Lang
    Lang <-->|Context retrieval| VDB
    Lang <-->|LLM Call| OpenAI[OpenAI API]
```

---

## 💻 Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Lucide Icons |
| **Backend** | FastAPI, Python 3.11+, Uvicorn, SQLAlchemy ORM, SQLite (local) / PostgreSQL (production), JWT / PyJWT, Passlib (Bcrypt) |
| **Database & Caching** | PostgreSQL (relational storage), Redis (session caching, rate-limiting) |
| **AI / Machine Learning** | Scikit-learn, XGBoost, LangChain, OpenAI APIs, Vector Database Integration |
| **Data Engineering** | Apache Kafka, PySpark, Apache Airflow, AWS S3 |
| **DevOps & Infrastructure** | Docker, Docker Compose, AWS EC2, GitHub Actions CI/CD |

---

## 📂 Repository Structure

```directory
ai_workflow_platform/
├── backend/                  # FastAPI Web Backend
│   ├── app/
│   │   ├── models/           # SQLAlchemy Database Models (Student, Inquiry, etc.)
│   │   ├── routers/          # API Routers (Students, Inquiries, ML, Chat)
│   │   ├── schemas/          # Pydantic Schemas for validation
│   │   ├── database.py       # SQLAlchemy engine & session configurations
│   │   └── main.py           # FastAPI Entry point & Middleware config
│   ├── seed.py               # Database seeder script
│   └── requirements.txt      # Python dependencies for the core backend
│
├── frontend/                 # Next.js 15 Frontend
│   ├── src/
│   │   ├── app/              # Next.js App Router (Layouts, Pages, Subroutes)
│   │   │   ├── students/     # Student List, Management, and Analytics Views
│   │   │   ├── inquiries/    # Inquiries, Lead scoring, and Pipelines
│   │   │   ├── page.tsx      # Main Dashboard with AI Insights & Charts
│   │   │   └── globals.css   # Main CSS & Tailwind rules
│   │   ├── components/       # Reusable shadcn/ui elements & Dashboard widgets
│   │   └── lib/              # Utility methods & Axios instance configuration
│   └── package.json          # Node.js dependencies & scripts
│
├── ai_pipeline/              # AI/ML Codebase
│   ├── assistant.py          # RAG pipeline implementation using LangChain & OpenAI
│   ├── dropout_prediction.py # ML model training & evaluation (XGBoost/Scikit-learn)
│   └── requirements.txt      # AI-related dependencies
│
├── data_pipeline/            # Event Streaming Pipelines
│   ├── producer.py           # Kafka Producer for application event streams
│   └── requirements.txt      # Data Engineering dependencies
│
├── docker-compose.yml        # Orchestration configuration for DB, Redis, & Kafka
└── README.md                 # Primary system manual
```

---

## 🌟 Core Features

1. **Student Management System**
   * Multi-branch profile management.
   * Course enrollment tracker and attendance matrices.
   * Smart Fee payment tracking with automated receipts.

2. **Lead & Inquiry Pipeline**
   * Sales pipeline mapping out new student inquiries.
   * Automated lead conversion tracking.
   * AI Lead scoring (high/medium/low convert probability).

3. **AI Dropout & Risk Prediction**
   * Trains XGBoost/Scikit-learn classification models on academic, engagement, and attendance features.
   * Flags students likely to discontinue, triggering preventative workflow reminders.

4. **Natural Language AI Assistant**
   * A conversational agent that acts on SQL databases / Vector Stores using a RAG architecture.
   * Deciphers queries like *"Show me students with less than 75% attendance"* or *"Which leads converted this week?"*.

5. **Real-time Event Streaming Architecture**
   * Captures mission-critical actions (attendance swipe, billing transactions, registration) and publishes them to Kafka topics.
   * Stream processes events via PySpark to generate real-time metrics for dashboards.

---

## ⚙️ Installation & Local Setup

### Prerequisites
* **Python 3.11+** installed.
* **Node.js 18+** & **npm** installed.
* **Docker & Docker Compose** installed.

---

### Step 1: Spin up Infrastructure Containers
Use Docker Compose to launch PostgreSQL, Redis, Zookeeper, and Kafka.
```bash
docker-compose up -d
```

### Step 2: Set up the Backend API
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Seed mock data into the database:
   ```bash
   python seed.py
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
The backend API is now running at `http://localhost:8000`. Swagger documentation is available at `http://localhost:8000/docs`.

---

### Step 3: Set up the Frontend (Next.js)
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Launch the Next.js development server:
   ```bash
   npm run dev
   ```
The Next.js client is now serving at `http://localhost:3000`.

---

### Step 4: Set up AI & Data Streaming Pipelines (Optional)
Install secondary packages to run event generation and local prediction tests:
```bash
# Set up AI Pipeline dependencies
cd ../ai_pipeline
pip install -r requirements.txt

# Set up Event Streaming Pipeline dependencies
cd ../data_pipeline
pip install -r requirements.txt
```

---

## 🔌 API Documentation

Detailed RESTful documentation is auto-generated and interactive. Once the backend is running, visit:
* **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
* **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### Key Endpoints:

| Endpoint | Method | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `/api/v1/students` | `GET` | Retrieve list of students with filters | Yes |
| `/api/v1/students/{id}` | `GET` | Get single student and full enrollment metadata | Yes |
| `/api/v1/inquiries` | `GET` | Get inquiry pipe status and conversion scores | Yes |
| `/api/v1/ml/predict-dropout` | `POST` | Feed raw student metrics to retrieve dropout probability | Yes |
| `/api/v1/chat/query` | `POST` | Natural language interface with the LangChain Assistant | Yes |

---

## 🤖 AI & ML System

### 1. Dropout Risk Analytics
Located in `/ai_pipeline/dropout_prediction.py`. It constructs statistical models evaluating:
* **Academic/Grade Trends**: Lower scores correlate to disengagement.
* **Attendance Rate**: Drop under 75% dramatically inflates risk scores.
* **System Interaction Frequency**: Logins, portal activities, and submission frequency.

### 2. Conversational RAG Engine
Located in `/ai_pipeline/assistant.py`. It integrates **LangChain** and standard models to allow administrative staff to query data context using natural language. It intercepts natural language, parses tables using prompt templates, and generates insights directly matching database states.

---

## 📊 Data & Streaming Pipeline

```
[ Frontend / App Events ]
           │ (REST / Kafka Producer)
           ▼
[ Apache Kafka (Broker: localhost:9092) ]
    ├── Topic: attendance-events
    ├── Topic: payment-events
    └── Topic: inquiry-events
           │
           ▼
[ PySpark Streaming Processor ]
           │ (Continuous Real-time Windows)
           ├───► Update Dashboard UI / PostgreSQL DB
           └───► Archive to AWS S3 Data Lake (Parquet Format)
```

1. **Kafka Integration**: Start producing simulator events using `/data_pipeline/producer.py`.
2. **PySpark Consumer**: Real-time analysis processes transactions and updates the database dashboards instantly.

---

## ☁️ Deployment & Production Scaling

To move the platform into production:

### 1. Database Configuration
Update backend database configuration (`/backend/app/database.py`) to swap out SQLite connection string for the containerized or hosted **PostgreSQL** instance:
```python
DATABASE_URL = "postgresql://admin:password@localhost:5432/ai_workflow"
```

### 2. Scaling with Multi-Tenancy
* **Database Level**: Use a tenant ID column (`tenant_id`) on all major models for logical tenant separation (SaaS multi-institute setup).
* **Load Balancer**: Deploy an Nginx reverse proxy or AWS Application Load Balancer (ALB) to redirect traffic across multiple FastAPI replicas.
* **Asynchronous Jobs**: Use Apache Airflow to run automated ML training triggers and execute batch reporting workflows nightly.

---
*Created and maintained by the AI Workflow Intelligence Development Team.*
