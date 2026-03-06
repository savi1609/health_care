import { useContext } from "react";
import { AppointmentsContext } from "../context/AppointmentsContext";

const useAppointments = () => {
  return useContext(AppointmentsContext);
};

export default useAppointments;