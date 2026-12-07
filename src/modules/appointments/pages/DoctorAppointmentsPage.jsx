import { useState } from 'react';
import { useDoctorAppointments } from '../hook/useDoctorAppointments';
import AppointmentsTable from '../components/AppointmentsTable';
import Button from '../../shared/components/Button';

const STATUS_OPTIONS = [
  { value: '', label: 'Todos los estados' },
  { value: 'BOOKED', label: 'Confirmado' },
  { value: 'ATTENDED', label: 'Completado' },
  { value: 'CANCELLED', label: 'Cancelado' },
  { value: 'NO_SHOW', label: 'Ausente' },
];

function DoctorAppointmentsPage() {
  const [filters, setFilters] = useState({ date: '', status: '' });
  const { appointments, loading, error, pagination, handleFilterChange } =
    useDoctorAppointments();

  const onInputChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...filters, [name]: value };
    setFilters(updated);
    handleFilterChange(updated);
  };

  const onClear = () => {
    const reset = { date: '', status: '' };
    setFilters(reset);
    handleFilterChange(reset);
  };

  return (
    <section>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-med-primary-900">Mis Turnos</h1>
        <p className="text-sm text-slate-500 mt-1">
          Consultá y filtrá tu agenda de pacientes asignados
        </p>
      </header>

      {/* Barra de filtros */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-4 items-end">
        <div className="w-full sm:w-48">
          <label
            htmlFor="filter-date"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Fecha
          </label>
          <input
            id="filter-date"
            name="date"
            type="date"
            value={filters.date}
            onChange={onInputChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-med-primary-600 focus:outline-none"
          />
        </div>

        <div className="w-full sm:w-52">
          <label
            htmlFor="filter-status"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Estado
          </label>
          <select
            id="filter-status"
            name="status"
            value={filters.status}
            onChange={onInputChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-med-primary-600 focus:outline-none bg-white"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {(filters.date || filters.status) && (
          <Button
            type="button"
            variant="secondary"
            onClick={onClear}
            className="text-xs"
          >
            Limpiar filtros
          </Button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600"
        >
          {error}
        </div>
      )}

      <AppointmentsTable
        appointments={appointments}
        loading={loading}
        pagination={pagination}
      />
    </section>
  );
}

export default DoctorAppointmentsPage;
