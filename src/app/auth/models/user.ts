export interface LoginRequest {
  usuario: string;
  clave: string;
}

interface Authority {
    authority: string;
}

export interface LoginResponse {
    token: string;
    bearer: string;
    nombreUsuario: string;
    establecimiento: string;
    authorities: Authority[];
}

export interface TokenPayload {
    sub: string; // Subject (user identifier)
    // name: string; // User's full name
    iat: number; // Issued at (timestamp)
    exp: number; // Expiration time (timestamp)
    roles: string[]; // User roles or authorities
}