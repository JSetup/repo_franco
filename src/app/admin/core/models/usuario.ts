export interface Direccion {
  pais: string;
  departamento: string;
  provincia: string;
  distrito: string;
  ubigeo: string;
  direccion: string;
  urbanizacion: string;
  id: string;
}

export interface Servidor {
  id: string;
  tipoDocumento: string;
  correo: string;
  telefono: string;
  numeroDocumento: string;
  apellidos: string;
  nombres: string;
  puesto: string;
  condicion: number;
  segmento: string;
  nombreUnidadOrganizacion: string;
  direccion: Direccion;
}

export interface Usuario {
  id: string;
  usuario: string;
  establecimiento: string;
  rol: string;
  servidor: Servidor;
}
