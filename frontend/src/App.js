import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import BookAppointment from "./pages/BookAppointment";

function App() {
  return (
    <BrowserRouter>

      <div className="navbar">
        <a href="/">Dashboard</a>
        <a href="/doctors">Doctors</a>
        <a href="/book">Book Appointment</a>
        <a href="/appointments">Appointments</a>
      </div>

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/book" element={<BookAppointment />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;