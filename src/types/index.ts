export interface Credentials {
  username?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Response<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  errors?: Record<string, string[]>
}


export interface Post{
  id?: string,
  title: string,
  body: string,
  file?: string | File | null;
  visibility: Visibility,
  createdAt?: string;
  updatedAt?: string;
  userId?: string,
}

export type Visibility = "public" | "private" | "friends" | "me";
export type Status = "idle" | "pending" | "fulfilled" | "rejected";
