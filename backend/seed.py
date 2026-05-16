from app.database import SessionLocal, engine, Base
from app.models.student import Student
from app.models.inquiry import Inquiry

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    if db.query(Student).count() == 0:
        print("Seeding students...")
        students = [
            Student(first_name="Alice", last_name="Smith", email="alice@example.com", phone="1234567890", risk_score=0.1),
            Student(first_name="Bob", last_name="Jones", email="bob@example.com", phone="0987654321", risk_score=0.8),
            Student(first_name="Charlie", last_name="Brown", email="charlie@example.com", phone="1112223333", risk_score=0.2)
        ]
        db.add_all(students)

    if db.query(Inquiry).count() == 0:
        print("Seeding inquiries...")
        inquiries = [
            Inquiry(student_name="David", contact_email="david.p@example.com", course_interest="Mathematics", status="New", conversion_score=0.9),
            Inquiry(student_name="Eva", contact_email="eva.p@example.com", course_interest="Physics", status="Contacted", conversion_score=0.6)
        ]
        db.add_all(inquiries)

    db.commit()
    db.close()
    print("Database seeded.")

if __name__ == "__main__":
    seed_db()
