import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import { AuthProvider } from './modules/auth/context/AuthProvider';
import ProtectedRoute from './modules/auth/components/ProtectedRoute';
import { ROLES } from './modules/auth/helpers/roles';

// Auth Module
import AdminLoginPage from './modules/auth/pages/AdminLoginPage';
import PatientLoginPage from './modules/auth/pages/PatientLoginPage';
import DoctorLoginPage from './modules/auth/pages/DoctorLoginPage';

// Patients Module
import PatientLayout from './modules/patients/components/PatientLayout';
import PatientHome from './modules/patients/pages/PatientHome';
import AppointmentsPage from './modules/patients/pages/AppointmentsPage';

// Dashboard Module
import DashboardLayout from './modules/dashboard/components/DashboardLayout';
import OverviewPage from './modules/dashboard/pages/OverviewPage';

// Domain Modules (Screaming Architecture)
import DoctorsPage from './modules/doctors/pages/DoctorsPage';
import SpecialtiesPage from './modules/specialties/pages/SpecialtiesPage';
import AppointmentsSearchPage from './modules/appointments/pages/AppointmentsSearchPage';
import AvailabilityPage from './modules/availability/pages/AvailabilityPage';
import DoctorAvailabilityPage from './modules/availability/pages/DoctorAvailabilityPage';
import DoctorAppointmentsPage from './modules/appointments/pages/DoctorAppointmentsPage';

const DOCTOR_NAV_ITEMS = [
  {
    to: '/doctor/home',
    label: 'Mis Turnos',
    isActiveMatch: (pathname) => pathname.startsWith('/doctor/home'),
    icon: (
      <svg
        className="w-5 h-5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.75"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    to: '/doctor/availability',
    label: 'Mis Disponibilidades',
    isActiveMatch: (pathname) => pathname.startsWith('/doctor/availability'),
    icon: (
      <svg
        className="w-5 h-5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.75"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

const routes = [
  // Rutas públicas
  {
    path: '/login',
    element: <PatientLoginPage />,
  },
  {
    path: '/doctor/login',
    element: <DoctorLoginPage />,
  },
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },

  // Rutas privadas de médicos (URL base, turnos y disponibilidad)
  {
    path: '/doctor',
    element: (
      <ProtectedRoute allowedRoles={[ROLES.DOCTOR]} redirectTo="/doctor/login">
        <DashboardLayout
          title="Portal Médico"
          subtitle="Gestión Clínica"
          navItems={DOCTOR_NAV_ITEMS}
          logoutRedirect="/doctor/login"
          roleLabel="Médico"
          avatarInitials="MD"
        />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/doctor/home" replace />,
      },
      {
        path: 'home',
        element: <DoctorAppointmentsPage />,
      },
      {
        path: 'availability',
        element: <DoctorAvailabilityPage />,
      },
    ],
  },

  // Rutas privadas de pacientes (URL base y turnos)
  {
    path: '/',
    element: (
      <ProtectedRoute allowedRoles={[ROLES.PATIENT]} redirectTo="/login">
        <PatientLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <PatientHome />,
      },
      {
        path: 'appointments',
        element: <AppointmentsPage />,
      },
    ],
  },

  // Rutas privadas de gestión clínica y administración
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={[ROLES.ADMIN]} redirectTo="/admin/login">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/home" replace />,
      },
      {
        path: 'home',
        element: <OverviewPage />,
      },
      {
        path: 'appointments',
        element: <AppointmentsSearchPage />,
      },
      // Rutas anteriores de la búsqueda de citas (se conservan como redirección).
      {
        path: 'patients',
        element: <Navigate to="/admin/appointments" replace />,
      },
      {
        path: 'patient-search',
        element: <Navigate to="/admin/appointments" replace />,
      },
      {
        path: 'specialties',
        element: <SpecialtiesPage />,
      },
      {
        path: 'doctors',
        element: <DoctorsPage />,
      },
      {
        path: 'availability',
        element: <AvailabilityPage />,
      },
    ],
  },

  // Redirección para cualquier otra URL
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
];

const router = createBrowserRouter(routes);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
