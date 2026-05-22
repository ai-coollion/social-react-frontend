import { API_ENDPOINTS } from '@/configs';
import apiRequest from '@/lib/axios';
import { LoginUserRes, MessageRes, UserFormData } from '@/types';

export const signUpUser = async (data: UserFormData): Promise<MessageRes> => {
  return apiRequest({
    method: 'POST',
    url: API_ENDPOINTS.AUTH.REGISTER,
    data,
    errorMessage: 'Registration failed',
  });
};

export const loginUser = async (
  data: Pick<UserFormData, 'email' | 'password'>,
): Promise<LoginUserRes> => {
  return apiRequest({
    method: 'POST',
    url: API_ENDPOINTS.AUTH.LOGIN,
    data,
    errorMessage: 'Login failed',
  });
};
