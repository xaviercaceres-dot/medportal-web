import { useCallback, useEffect, useRef, useState } from 'react';
import useAuth from '../../auth/hook/useAuth';
import {
  createAvailability,
  getMyAvailabilities,
  updateAvailability,
} from '../services/availabilityApi';
import {
  buildAvailabilityPayload,
  buildScheduleFromData,
  createDefaultSchedule,
} from '../helpers/scheduleUtils';
import { getApiError } from '../../shared/api/apiError';

export function useMyAvailability() {
  const { doctorId } = useAuth();
  const [schedule, setSchedule] = useState(createDefaultSchedule);
  const [hasCurrentAvailability, setHasCurrentAvailability] = useState(false);
  const [loadingSchedule, setLoadingSchedule] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const latestRequestId = useRef(0);

  const fetchMyAvailabilities = useCallback(async () => {
    const requestId = ++latestRequestId.current;
    setLoadingSchedule(true);
    setError('');

    try {
      const data = await getMyAvailabilities();
      if (requestId !== latestRequestId.current) return;

      setSchedule(buildScheduleFromData(data));
      setHasCurrentAvailability(data.length > 0);
    } catch (requestError) {
      if (requestId !== latestRequestId.current) return;

      setError(getApiError(requestError).message);
      setSchedule(createDefaultSchedule());
      setHasCurrentAvailability(false);
    } finally {
      if (requestId === latestRequestId.current) {
        setLoadingSchedule(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchMyAvailabilities();
    return () => {
      latestRequestId.current += 1;
    };
  }, [fetchMyAvailabilities]);

  const handleSave = async (values) => {
    setError('');
    setMessage('');

    if (!doctorId) {
      setError('No se encontró el identificador del médico en la sesión.');
      return;
    }

    setSaving(true);
    try {
      const payload = buildAvailabilityPayload(doctorId, values);

      if (hasCurrentAvailability) await updateAvailability(payload);
      else await createAvailability(payload);

      await fetchMyAvailabilities();
      setMessage(
        'Disponibilidad guardada correctamente. Se generaron los turnos de 30 minutos hasta fin de mes.'
      );
    } catch (requestError) {
      setError(getApiError(requestError).message);
    } finally {
      setSaving(false);
    }
  };

  return {
    schedule,
    loadingSchedule,
    saving,
    error,
    message,
    handleSave,
    handleReset: fetchMyAvailabilities,
  };
}
