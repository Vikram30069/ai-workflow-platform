from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class InquiryBase(BaseModel):
    student_name: str
    parent_name: Optional[str] = None
    contact_email: EmailStr
    contact_phone: Optional[str] = None
    course_interest: str
    status: str = "New"

class InquiryCreate(InquiryBase):
    pass

class InquiryResponse(InquiryBase):
    id: int
    conversion_score: float
    created_at: datetime

    class Config:
        from_attributes = True
