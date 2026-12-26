import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hook/useAuth';
import { getApiError } from '../../shared/api/apiError';
import Button from '../../shared/components/Button';
import AuthLayout from '../components/AuthLayout';
import LoginField from '../components/LoginField';
import { LockIcon, MailIcon } from '../components/AuthIcons';
import { EMAIL_PATTERN } from '../helpers/validations';
import { HOME_BY_ROLE, ROLES } from '../helpers/roles';

const doctorLoginMessages = {
  401: 'El correo y la matrícula ingresados no coinciden con un médico registrado.',
};

function DoctorLoginPage() {
  const [errorMessage, setErrorMessage] = useState('');
  const { signinDoctor } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: '', licenseNumber: '' } });

  const onSubmit = async ({ email, licenseNumber }) => {
    setErrorMessage('');
    try {
      await signinDoctor(email.trim(), licenseNumber.trim());
      navigate(HOME_BY_ROLE[ROLES.DOCTOR]);
    } catch (error) {
      setErrorMessage(getApiError(error, doctorLoginMessages).message);
    }
  };

  return (
    <AuthLayout
      title="Portal Médico"
      subtitle="Ingresá con tu correo y matrícula profesional para gestionar tus turnos"
      bottomLink={
        <Link
          to="/admin/login"
          className="text-xs text-med-primary-200 hover:text-white transition"
        >
          ← Volver al Portal de Administración
        </Link>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <LoginField
          id="doctor-email"
          label="Correo Electrónico"
          type="email"
          icon={<MailIcon />}
          error={errors.email?.message}
          inputProps={{
            placeholder: 'medico@medportal.com',
            autoComplete: 'email',
            ...register('email', {
              required: 'El correo electrónico es obligatorio',
              pattern: {
                value: EMAIL_PATTERN,
                message: 'Ingresá un correo electrónico válido',
              },
            }),
          }}
        />

        <LoginField
          id="doctor-license"
          label="Matrícula Profesional"
          type="text"
          icon={<LockIcon />}
          error={errors.licenseNumber?.message}
          inputProps={{
            placeholder: 'Ej: MP-12345',
            autoComplete: 'off',
            ...register('licenseNumber', {
              required: 'La matrícula profesional es obligatoria',
            }),
          }}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full text-sm"
        >
          {isSubmitting ? 'Ingresando...' : 'Ingresar al Portal Médico'}
        </Button>

        {errorMessage && (
          <div
            role="alert"
            className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 text-center"
          >
            {errorMessage}
          </div>
        )}
      </form>
    </AuthLayout>
  );
}

export default DoctorLoginPage;
