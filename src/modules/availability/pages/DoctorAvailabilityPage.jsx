import { useMyAvailability } from '../hook/useMyAvailability';
import ScheduleConfigForm from '../components/ScheduleConfigForm';

function DoctorAvailabilityPage() {
  const {
    schedule,
    loadingSchedule,
    saving,
    error,
    message,
    handleSave,
    handleReset,
  } = useMyAvailability();

  return (
    <section>
      <header className="mb-6">
        <h1 className="text-xl font-bold text-med-text-main">
          Mi Disponibilidad Horaria
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configurá tus días y rangos horarios de atención para el mes en curso.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm flex items-start gap-3">
            <svg
              className="text-med-primary-900 w-5 h-5 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xs text-slate-600 leading-relaxed">
              Los cambios generan turnos de 30 minutos desde hoy hasta fin de
              mes, sin incluir feriados. Las citas ya programadas no se verán
              afectadas automáticamente.
            </p>
          </div>
        </div>

        <ScheduleConfigForm
          schedule={schedule}
          loading={loadingSchedule}
          saving={saving}
          error={error}
          message={message}
          onSubmit={handleSave}
          onCancel={handleReset}
        />
      </div>
    </section>
  );
}

export default DoctorAvailabilityPage;
