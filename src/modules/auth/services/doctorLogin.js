import { instance } from '../../shared/api/axiosInstance';

export const doctorLogin = async (email, licenseNumber) => {
  const response = await instance.post('/api/auth/doctor/login', {
    email: email,
    licenseNumber: licenseNumber,
  });

  return { data: response.data, error: null };
};
