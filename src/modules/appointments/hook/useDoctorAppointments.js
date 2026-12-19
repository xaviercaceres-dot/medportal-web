import { useCallback, useEffect, useRef, useState } from 'react';
import { getDoctorAppointments } from '../services/appointmentsApi';
import { getApiError } from '../../shared/api/apiError';

const PAGE_SIZE = 10;
const INITIAL_FILTERS = { date: '', status: '' };

export function useDoctorAppointments() {
  const appliedFilters = useRef(INITIAL_FILTERS);
  const latestRequestId = useRef(0);

  const [result, setResult] = useState({
    data: [],
    total: 0,
    pageIndex: 1,
    pageSize: PAGE_SIZE,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAppointments = useCallback(async (filters, pageIndex = 1) => {
    const requestId = ++latestRequestId.current;
    setLoading(true);
    setError('');

    try {
      const page = await getDoctorAppointments({
        ...filters,
        pageSize: PAGE_SIZE,
        pageIndex,
      });

      if (requestId !== latestRequestId.current) return;
      setResult(page);
    } catch (requestError) {
      if (requestId !== latestRequestId.current) return;
      setResult({ data: [], total: 0, pageIndex: 1, pageSize: PAGE_SIZE });
      setError(getApiError(requestError).message);
    } finally {
      if (requestId === latestRequestId.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchAppointments(appliedFilters.current, 1);
    return () => {
      latestRequestId.current += 1;
    };
  }, [fetchAppointments]);

  const handleFilterChange = (newFilters) => {
    appliedFilters.current = newFilters;
    fetchAppointments(newFilters, 1);
  };

  const handlePageChange = (pageIndex) => {
    fetchAppointments(appliedFilters.current, pageIndex);
  };

  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

  return {
    appointments: result.data,
    loading,
    error,
    pagination: {
      currentPage: result.pageIndex,
      totalPages,
      totalItems: result.total,
      pageSize: result.pageSize,
      onPageChange: handlePageChange,
    },
    handleFilterChange,
  };
}
