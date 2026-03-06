from pydantic import BaseModel
from datetime import datetime

class DoctorCreate(BaseModel):
    name: str
    specialization: str
    start_hour: int
    end_hour: int

class DoctorOut(DoctorCreate):
    id: int
    class Config:
        orm_mode = True

class AppointmentCreate(BaseModel):
    doctor_id: int
    patient_name: str
    slot: datetime

class AppointmentOut(AppointmentCreate):
    id: int
    class Config:
        orm_mode = True