// Coinciden con los DTO de AuthenticationAPI (RegisterRequestDto, LoginRequestDto, AuthResponseDto)

export interface RegisterRequest {
  nombreCompleto: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  expiration: string;
  refreshToken?: string;
}

// Respuesta de GET /api/Auth/me
export interface CurrentUser {
  id: string;
  email: string;
  nombre: string;
  roles: string[];
}
