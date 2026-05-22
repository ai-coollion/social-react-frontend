import { IUser } from './user';

export interface IPost {
  title: string;
  content: string;
}

export type PostFormData = Partial<IPost>;

export interface PostResType {
  postId: string;
  user: Pick<IUser, 'username' | 'email' | 'uid'>;
  title: string;
  content: string;
  likes: string[];
  comments: CommentResType[];
  createdAt: string;
}

export interface CommentResType {
  user: Pick<IUser, 'username' | 'email' | 'uid'>;
  content: string;
  createdAt: string;
  _id: string;
}
