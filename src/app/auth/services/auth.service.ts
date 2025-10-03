import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequest, LoginResponse } from '../models/user';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StorageService } from '../../admin/services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/usuarios`;

  private readonly TOKEN_KEY = 'auth_token';

  constructor(private http: HttpClient, private storage: StorageService) { }

  /**
   * Envía las credenciales al API para autenticar al usuario.
   * @param credentials Las credenciales del usuario (usuario y contraseña).
   * @returns Un Observable con la respuesta del API.
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        // Al recibir una respuesta exitosa, guarda el token.
        this.saveToken(response.token);
      })
    );
  }

  /**
   * Guarda el token de autenticación en el almacenamiento local.
   * OWASP: localStorage es vulnerable a ataques XSS. Para mayor seguridad,
   * el backend debería implementar cookies HttpOnly. Dado que controlamos
   * solo el frontend, usamos localStorage como un estándar común.
   * @param token El token JWT recibido del API.
   */
  private saveToken(token: string): void {
    // localStorage.setItem(this.TOKEN_KEY, token);
    this.storage.set(this.TOKEN_KEY, token);
  }

  /**
   * Elimina el token del almacenamiento local (logout).
   */
  logout(): void {
    // localStorage.removeItem(this.TOKEN_KEY);
    this.storage.remove(this.TOKEN_KEY);
  }

  /**
   * Verifica si el usuario está actualmente autenticado (tiene un token).
   */
  isAuthenticated(): boolean {
    debugger
    console.log("Here in isAuthenticated");
    // const token = localStorage.getItem(this.TOKEN_KEY);
    const token = this.storage.get(this.TOKEN_KEY);
    // Podrías añadir una validación de expiración del token aquí.
    return !!token;
  }



}
