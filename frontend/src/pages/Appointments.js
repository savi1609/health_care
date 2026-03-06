import { useEffect,useState } from "react";
import axios from "axios";

function Appointments(){

const [appointments,setAppointments]=useState([])

useEffect(()=>{

axios.get("http://127.0.0.1:8000/appointments/")
.then(res=>setAppointments(res.data))

},[])

return(

<div>

<h2>Appointments</h2>

{appointments.map(a=>(

<div className="card" key={a.id}>

<p>Patient: {a.patient_name}</p>
<p>Doctor ID: {a.doctor_id}</p>
<p>Time: {a.appointment_time}</p>

</div>

))}

</div>

)

}

export default Appointments