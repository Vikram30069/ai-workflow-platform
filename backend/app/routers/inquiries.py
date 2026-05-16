from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.inquiry import Inquiry
from ..schemas.inquiry import InquiryCreate, InquiryResponse

router = APIRouter()

@router.post("/", response_model=InquiryResponse)
def create_inquiry(inquiry: InquiryCreate, db: Session = Depends(get_db)):
    new_inquiry = Inquiry(**inquiry.model_dump())
    db.add(new_inquiry)
    db.commit()
    db.refresh(new_inquiry)
    return new_inquiry

@router.get("/", response_model=List[InquiryResponse])
def get_inquiries(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    inquiries = db.query(Inquiry).offset(skip).limit(limit).all()
    return inquiries

@router.put("/{inquiry_id}", response_model=InquiryResponse)
def update_inquiry_status(inquiry_id: int, status: str, db: Session = Depends(get_db)):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if inquiry is None:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    inquiry.status = status
    db.commit()
    db.refresh(inquiry)
    return inquiry
