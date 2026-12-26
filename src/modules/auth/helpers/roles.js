export const ROLES = Object.freeze({
  ADMIN: 'ADMINISTRADOR',
  PATIENT: 'PACIENTE',
  DOCTOR: 'MEDICO',
});

export const HOME_BY_ROLE = Object.freeze({
  [ROLES.ADMIN]: '/admin/home',
  [ROLES.PATIENT]: '/',
  [ROLES.DOCTOR]: '/doctor/home',
});

export const isKnownRole = (role) => Object.values(ROLES).includes(role);
