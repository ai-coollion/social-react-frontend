export interface UserFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface IUser {
  uid: string;
  username: string;
  email: string;
  following: string[];
  followers: string[];
  isLoading?: boolean;
  isFollowing?: boolean;
}

export type User = Partial<IUser>;

export interface MessageRes {
  message: string;
}
