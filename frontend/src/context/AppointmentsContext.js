import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AppointmentsContext = createContext();

export const AppointmentsProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/appointments/");
      setAppointments(res.data);
      setError(null);
    } catch {
      setError("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  const addAppointment = async (data) => {
    try {
      const res = await api.post("/appointments/", data);
      setAppointments((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const cancelAppointment = async (id) => {
    await api.delete(`/appointments/${id}`);
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  useEffect(() => {
    fetchAppointments();

    const interval = setInterval(() => {
      fetchAppointments();
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AppointmentsContext.Provider
      value={{
        appointments,
        loading,
        error,
        fetchAppointments,
        addAppointment,
        cancelAppointment,
      }}
    >
      {children}
    </AppointmentsContext.Provider>
  );
};