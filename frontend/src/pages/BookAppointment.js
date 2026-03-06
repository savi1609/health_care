import { useState,useEffect } from "react";
import axios from "axios";

function BookAppointment(){

const [doctors,setDoctors]=useState([])
const [patient,setPatient]=useState("")
const [doctor,setDoctor]=useState("")
const [time,setTime]=useState("")

useEffect(()=>{

axios.get("http://127.0.0.1:8000/doctors/")
.then(res=>setDoctors(res.data))

},[])

const book=async(e)=>{

e.preventDefault()

await axios.post("http://127.0.0.1:8000/appointments/",{
doctor_id:Number(doctor),
patient_name:patient,
appointment_time:time
})

alert("Appointment booked")

}

return(

<div>

<h2>Book Appointment</h2>

<div className="card">

<form onSubmit={book}>

<input
placeholder="Patient Name"
value={patient}
onChange={(e)=>setPatient(e.target.value)}
/>

<select
value={doctor}
onChange={(e)=>setDoctor(e.target.value)}
>

<option>Select Doctor</option>

{doctors.map(d=>(
<option key={d.id} value={d.id}>
{d.name}
</option>
))}

</select>

<input
type="datetime-local"
value={time}
onChange={(e)=>setTime(e.target.value)}
/>

<button>Book</button>

</form>

</div>

</div>

)

}

export default BookAppointment