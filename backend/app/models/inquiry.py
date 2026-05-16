from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean
from ..database import Base
import datetime

class Inquiry(Base):
    __tablename__ = "inquiries"

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String, index=True)
    parent_name = Column(String)
    contact_email = Column(String, index=True)
    contact_phone = Column(String)
    course_interest = Column(String)
    status = Column(String, default="New") # New, Contacted, Converted, Dropped
    conversion_score = Column(Float, default=0.5) # AI predicted conversion prob
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
