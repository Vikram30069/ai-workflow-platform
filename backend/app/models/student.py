from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean
from ..database import Base
import datetime

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, index=True)
    last_name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    enrollment_date = Column(DateTime, default=datetime.datetime.utcnow)
    is_active = Column(Boolean, default=True)
    risk_score = Column(Float, default=0.0) # AI predicted dropout risk
