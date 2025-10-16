import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequest, LoginResponse, TokenPayload } from '../models/user';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StorageService } from '../../admin/services/storage.service';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { query } from 'express';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/usuarios`;

  private readonly TOKEN_KEY = environment.authToken;

  constructor(private http: HttpClient, 
    private storage: StorageService,
    private cookieService: CookieService,
    private router: Router
  ) { }

  /**
   * Envía las credenciales al API para autenticar al usuario.
   * @param credentials Las credenciales del usuario (usuario y contraseña).
   * @returns Un Observable con la respuesta del API.
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        // Al recibir una respuesta exitosa, guarda el token en storage y cookie
        if (response?.token) {
          this.saveToken(response.token);
        }
        this.setTokenCookie(response.token);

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

  private setTokenCookie(token: string): void {
    this.cookieService.set(this.TOKEN_KEY, token, 1, '/');
  }

  public getToken(): string {
    // Preferimos storage local para checks rápidos, cookie se usa para server if needed
    return this.storage.get(this.TOKEN_KEY) || this.cookieService.get(this.TOKEN_KEY);
  }

  public getTokenCookieDecode(): TokenPayload {
    const token = this.cookieService.get(this.TOKEN_KEY);
    
    return JSON.parse(atob(token.split('.')[1]));    
  }

  public isTokenCookieExpired(): boolean {
    const tokenPayload = this.getTokenCookieDecode();
    const currentTime = Math.floor(Date.now() / 1000); // Tiempo actual en segundos 
    return tokenPayload.exp < currentTime;
  }

  /**
   * Elimina el token del almacenamiento local (logout).
   */
  logout(voluntary:boolean = false, ruta: string = ''): void {
    // localStorage.removeItem(this.TOKEN_KEY);
    debugger
    console.log('Logging out, voluntary:', voluntary, 'from: xXx', 'ruta:', ruta );
    this.storage.remove(this.TOKEN_KEY);
    this.cookieService.delete(this.TOKEN_KEY, '/');

    if(voluntary){
      this.router.navigate(['/auth/login']);
      return;
    }
    
    const currentUrl = ruta ?? this.router.url;
    console.log('Redirecting to login from:', currentUrl);
    this.router.navigate(['/auth/login'], {queryParams: { returnUrl: currentUrl }});

  }

  /**
   * Verifica si el usuario está actualmente autenticado (tiene un token).
   */
  isAuthenticated(): boolean {
    // debugger
    // console.log("Here in isAuthenticated");
    // const token = localStorage.getItem(this.TOKEN_KEY);
    const token = this.storage.get(this.TOKEN_KEY);
    // Podrías añadir una validación de expiración del token aquí.
    return !!token;
  }



}
