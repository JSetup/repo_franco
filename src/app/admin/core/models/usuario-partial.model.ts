import { Direccion, Servidor, Usuario } from './usuario';

/**
 * Para crear o actualizar datos sin requerir todos los campos obligatorios
 * del modelo principal.
 */

// Dirección parcial: permite omitir campos al crear o actualizar
export type DireccionPartial = Partial<Omit<Direccion, 'id'>>;

// Servidor parcial: anida la dirección parcial
export interface ServidorPartial extends Partial<Omit<Servidor, 'id' | 'direccion'>> {
  direccion?: DireccionPartial;
}

// Usuario parcial: se usa en formularios de creación (POST)
export interface UsuarioCreate extends Partial<Omit<Usuario, 'id' | 'servidor'>> {
  servidor: ServidorPartial;
}



// Payload de actualización de Usuario
export interface UpdateUsuarioPayload {
  /** nombre de usuario */
  usuario?: string;

  /** clave nueva del usuario */
  clave?: string;

  /** id del establecimiento (nota: difiere de Usuario.establecimiento:string) */
  establecimientoId?: number;

  /** código/clave del rol (p.ej., "SUADM") */
  rol?: string;

  /** datos del servidor asociados */
  servidor?: ServidorPartial;
}