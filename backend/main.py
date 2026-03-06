from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
import models, schemas
from database import engine, SessionLocal, Base



app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/doctors/", response_model=schemas.DoctorOut)
def create_doctor(doctor: schemas.DoctorCreate, db: Session = Depends(get_db)):
    if doctor.start_hour >= doctor.end_hour:
        raise HTTPException(status_code=400, detail="Start hour must be less than end hour")

    db_doctor = models.Doctor(**doctor.dict())
    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)
    return db_doctor

@app.get("/doctors/", response_model=list[schemas.DoctorOut])
def list_doctors(db: Session = Depends(get_db)):
    return db.query(models.Doctor).all()

@app.post("/appointments/", response_model=schemas.AppointmentOut)
def book_appointment(app_data: schemas.AppointmentCreate, db: Session = Depends(get_db)):

    doctor = db.query(models.Doctor).filter(models.Doctor.id == app_data.doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")

    hour = app_data.slot.hour
    if hour < doctor.start_hour or hour >= doctor.end_hour:
        raise HTTPException(status_code=400, detail="Outside working hours")

    existing = db.query(models.Appointment).filter(
        models.Appointment.doctor_id == app_data.doctor_id,
        models.Appointment.slot == app_data.slot
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Slot already booked")

    new_app = models.Appointment(**app_data.dict())
    db.add(new_app)
    db.commit()
    db.refresh(new_app)
    return new_app

@app.delete("/appointments/{id}")
def cancel_appointment(id: int, db: Session = Depends(get_db)):
    appointment = db.query(models.Appointment).filter(models.Appointment.id == id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")

    db.delete(appointment)
    db.commit()
    return {"message": "Appointment cancelled"}
@app.get("/appointments/")
def list_appointments(db: Session = Depends(get_db)):
    return db.query(models.Appointment).all()