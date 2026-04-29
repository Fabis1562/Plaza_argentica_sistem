import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layouts/RootLayout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import PatientsList from "./pages/PatientsList";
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
import Home from "./pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home, // Ahora la raíz es pública para ver los doctores y locales
  },
  {
    path: "/login",
    Component: Login, // El login ahora vive en su propia URL
  },
  {
    path: "/",
    Component: RootLayout,
    children: [
      // Rutas disponibles para cualquier usuario autenticado (controlado por RootLayout)
      { path: "dashboard", Component: Dashboard },
      { path: "appointments", Component: Appointments },
      { path: "help", Component: Help },

      // Rutas protegidas por Rol
      {
        element: <ProtectedRoute allowedRoles={['medico', 'recepcionista', 'admin']} />,
        children: [
          { path: "patients", Component: PatientsList },
          { path: "patient/:id", Component: PatientRecord },
        ]
      },
      {
        element: <ProtectedRoute allowedRoles={['medico', 'admin']} />,
        children: [
          { path: "consultation/:appointmentId", Component: MedicalConsultation },
          { path: "reports", Component: Reports },
        ]
      },
      {
        element: <ProtectedRoute allowedRoles={['medico', 'paciente', 'admin']} />,
        children: [
          { path: "prescriptions", Component: Prescriptions },
        ]
      },
      {
        element: <ProtectedRoute allowedRoles={['recepcionista', 'admin']} />,
        children: [
          { path: "financial", Component: Financial },
        ]
      },
      {
        element: <ProtectedRoute allowedRoles={['admin']} />,
        children: [
          { path: "tenants", Component: Tenants },
          { path: "hr", Component: HumanResources },
          { path: "maintenance", Component: Maintenance },
          { path: "security", Component: Security },
          { path: "communication", Component: Communication },
          { path: "administration", Component: Administration },
        ]
      }
    ],
  },
]);