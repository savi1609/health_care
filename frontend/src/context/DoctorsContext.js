import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const DoctorsContext = createContext();

export const DoctorsProvider = ({ children }) => {

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await api.get("/doctors/");
      setDoctors(res.data);
    } catch (err) {
      setError("Failed to load doctors");
    }
  };

  const addDoctor = async (doctor) => {
    try {
      setLoading(true);

      await api.post("/doctors/", doctor);

      fetchDoctors();

    } catch (err) {
      setError("Failed to add doctor");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <DoctorsContext.Provider
      value={{ doctors, addDoctor, loading, error }}
    >
      {children}
    </DoctorsContext.Provider>
  );
};