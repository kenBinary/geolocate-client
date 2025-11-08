export interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  dateCreated?: string;
}

export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
}

export interface SignUpResponse {
  message: string;
  user: User;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface SignInResponse {
  message: string;
  accessToken: string;
  refreshToken: string;
  user: User;
}
