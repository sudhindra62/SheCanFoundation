export interface Submission {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
}

export interface ApiError {
  error: string;
}
