import { useContext } from "react";
import { DoctorsContext } from "../context/DoctorsContext";

const useDoctors = () => {
  return useContext(DoctorsContext);
};

export default useDoctors;