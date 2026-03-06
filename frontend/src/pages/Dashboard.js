import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {

      const doctorsRes = await axios.get("http://127.0.0.1:8000/doctors/");
      const appointmentsRes = await axios.get("http://127.0.0.1:8000/appointments/");

      setDoctors(doctorsRes.data);
      setAppointments(appointmentsRes.data);

    } catch (err) {
      console.log(err);
    }
  };

  const todayDate = new Date().toISOString().slice(0,10);

  const todayAppointments = appointments.filter(a =>
    a.appointment_time && a.appointment_time.startsWith(todayDate)
  );

 return (

<div>

<h2>Dashboard</h2>

<div className="dashboard-grid">

<div className="card">
<h3>Total Doctors</h3>
<p>{doctors.length}</p>
</div>

<div className="card">
<h3>Appointments Today</h3>
<p>{todayAppointments.length}</p>
</div>

<div className="card">
<h3>Total Upcoming</h3>
<p>{appointments.length}</p>
</div>

</div>

</div>

);
}

export default Dashboard;