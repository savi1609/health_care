import { useState } from "react";
import useDoctors from "../hooks/useDoctors";

function Doctors() {
  const { doctors, addDoctor, loading, error } = useDoctors();

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    start_hour: "",
    end_hour: ""
  });

  const [formErrors, setFormErrors] = useState({});

  const validate = () => {
    const errors = {};

    if (!formData.name || formData.name.length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    if (!formData.specialization) {
      errors.specialization = "Specialization is required";
    }

    const start = Number(formData.start_hour);
    const end = Number(formData.end_hour);

    if (isNaN(start) || start < 0 || start > 23) {
      errors.start_hour = "Start hour must be between 0 and 23";
    }

    if (isNaN(end) || end < 0 || end > 23) {
      errors.end_hour = "End hour must be between 0 and 23";
    }

    if (start >= end) {
      errors.end_hour = "End hour must be greater than start hour";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      try {
        await addDoctor({
          ...formData,
          start_hour: Number(formData.start_hour),
          end_hour: Number(formData.end_hour)
        });

        setFormData({
          name: "",
          specialization: "",
          start_hour: "",
          end_hour: ""
        });

      } catch (err) {}
    }
  };

  return (
  <div className="container">

    <h2 className="title">Doctors</h2>

    <div className="card">
      <form onSubmit={handleSubmit}>

        <input
          placeholder="Doctor Name"
          value={formData.name}
          onChange={(e)=>setFormData({...formData,name:e.target.value})}
        />
        {formErrors.name && <p className="error">{formErrors.name}</p>}

        <input
          placeholder="Specialization"
          value={formData.specialization}
          onChange={(e)=>setFormData({...formData,specialization:e.target.value})}
        />
        {formErrors.specialization && <p className="error">{formErrors.specialization}</p>}

        <input
          type="number"
          placeholder="Start Hour"
          value={formData.start_hour}
          onChange={(e)=>setFormData({...formData,start_hour:e.target.value})}
        />

        <input
          type="number"
          placeholder="End Hour"
          value={formData.end_hour}
          onChange={(e)=>setFormData({...formData,end_hour:e.target.value})}
        />

        <button type="submit">
          {loading ? "Adding..." : "Add Doctor"}
        </button>

      </form>
    </div>

    {doctors.map((doc)=>(
      <div className="card doctor-card" key={doc.id}>
        <h3>{doc.name}</h3>
        <p>{doc.specialization}</p>
        <p>{doc.start_hour}:00 - {doc.end_hour}:00</p>
      </div>
    ))}

  </div>
);
}

export default Doctors;