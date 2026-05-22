import { API_ENDPOINTS } from '@/configs';
import apiRequest from '@/lib/axios';
import { IPost, MessageRes, PostResType } from '@/types';

export const createPost = async (data: IPost): Promise<MessageRes> => {
  return apiRequest({
    method: 'POST',
    url: API_ENDPOINTS.POST.CREATE,
    data,
    errorMessage: 'Post Creation failed',
  });
};

export const getPostsByUser = async (): Promise<PostResType[]> => {
  return apiRequest({
    method: 'GET',
    url: API_ENDPOINTS.POST.CREATE,
    errorMessage: 'Get Posts failed',
  });
};

export const likePost = async (endPoint: string): Promise<MessageRes> => {
  return apiRequest({
    method: 'PATCH',
    url: API_ENDPOINTS.POST.LIKE + endPoint,
    errorMessage: 'Like Posts failed',
  });
};

export const unLikePost = async (endPoint: string): Promise<MessageRes> => {
  return apiRequest({
    method: 'PATCH',
    url: API_ENDPOINTS.POST.UNLIKE + endPoint,
    errorMessage: 'Like Posts failed',
  });
};

export const addComment = async (
  data: Omit<IPost, 'title'>,
  endPoint: string,
): Promise<MessageRes> => {
  return apiRequest({
    method: 'POST',
    url: API_ENDPOINTS.POST.COMMENT + endPoint,
    data,
    errorMessage: 'Like Posts failed',
  });
};
