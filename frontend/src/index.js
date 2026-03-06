import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { DoctorsProvider } from "./context/DoctorsContext";
import { AppointmentsProvider } from "./context/AppointmentsContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <DoctorsProvider>
      <AppointmentsProvider>
        <App />
      </AppointmentsProvider>
    </DoctorsProvider>
  </React.StrictMode>
);
