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
