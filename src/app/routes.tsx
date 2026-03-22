import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layouts/RootLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import PatientRecord from "./pages/PatientRecord";
import MedicalConsultation from "./pages/MedicalConsultation";
import Prescriptions from "./pages/Prescriptions";
import Financial from "./pages/Financial";
import Tenants from "./pages/Tenants";
import HumanResources from "./pages/HumanResources";
import Maintenance from "./pages/Maintenance";
import Security from "./pages/Security";
import Communication from "./pages/Communication";
import Reports from "./pages/Reports";
import Administration from "./pages/Administration";
import Help from "./pages/Help";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/",
    Component: RootLayout,
    children: [
      { path: "dashboard", Component: Dashboard },
      { path: "appointments", Component: Appointments },
      { path: "patient/:id", Component: PatientRecord },
      { path: "consultation/:appointmentId", Component: MedicalConsultation },
      { path: "prescriptions", Component: Prescriptions },
      { path: "financial", Component: Financial },
      { path: "tenants", Component: Tenants },
      { path: "hr", Component: HumanResources },
      { path: "maintenance", Component: Maintenance },
      { path: "security", Component: Security },
      { path: "communication", Component: Communication },
      { path: "reports", Component: Reports },
      { path: "administration", Component: Administration },
      { path: "help", Component: Help },
    ],
  },
]);
