import { API_ENDPOINTS } from '@/configs';
import apiRequest from '@/lib/axios';
import { MessageRes, User, UserFormData } from '@/types';

export const exploreUsers = async (): Promise<User[]> => {
  return apiRequest({
    method: 'GET',
    url: API_ENDPOINTS.USER.EXPLORE,
    errorMessage: 'Explore Users failed',
  });
};

export const followToUser = async (endPoint: string): Promise<MessageRes> => {
  return apiRequest({
    method: 'PATCH',
    url: API_ENDPOINTS.USER.FOLLOW + endPoint,
    errorMessage: 'Follow User failed',
  });
};

export const unFollowToUser = async (endPoint: string): Promise<MessageRes> => {
  return apiRequest({
    method: 'PATCH',
    url: API_ENDPOINTS.USER.UNFOLLOW + endPoint,
    errorMessage: 'Unfollow User failed',
  });
};

export const getUserProfile = async (): Promise<User> => {
  return apiRequest({
    method: 'GET',
    url: API_ENDPOINTS.USER.PROFILE,
    errorMessage: 'Get User Profile Failed',
  });
};

export const updateUser = async (data: UserFormData): Promise<MessageRes> => {
  return apiRequest({
    method: 'POST',
    url: API_ENDPOINTS.USER.PROFILE,
    data,
    errorMessage: 'Registration failed',
  });
};
