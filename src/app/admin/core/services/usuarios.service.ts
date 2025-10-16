import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Usuario } from '../models/usuario';
import { UpdateUsuarioPayload, UsuarioCreate } from '../models/usuario-partial.model';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private URL_BASE: string = `${environment.apiUrl}/usuarios`;


  constructor(private http: HttpClient) {

  }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.URL_BASE);
  }

  getUsuario(id: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.URL_BASE}/${id}`);
  }

   // ======== POST: Registro de usuario ========
  registrarUsuario(data: UsuarioCreate): Observable<any> {
    return this.http.post(`${this.URL_BASE}/usuario`, data);
  }

  actualizarUsuario(id: string, data: UpdateUsuarioPayload): Observable<any> {
    return this.http.put(`${this.URL_BASE}/${id}`, data);
  }

  eliminarUsuario(id: string): Observable<any> {
    return this.http.delete(`${this.URL_BASE}/${id}`);
  }

  resetClave(usuario: string, appPublicBaseUrl: string): Observable<any> {
    const url = `${this.URL_BASE}/resetClave`;

    const headers = new HttpHeaders({
      'X-App-Public-BaseUrl': appPublicBaseUrl
    });

    const body = { usuario };

    return this.http.post<any>(url, body, { headers });
  }

  // ======== Catálogos ========

  obtenerTiposDocumento(): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/tipoDocumento`);
    return of([
      { id: '01', nombre: 'DNI' },
      { id: '03', nombre: 'Carnet Extranjería' },
      { id: '04', nombre: 'Pasaporte' }
    ]);
  }

  obtenerCondiciones(): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/condicion`);
    return of([
      { id: 1, nombre: 'Nombrado' },
      { id: 2, nombre: 'Contratado' },
      { id: 3, nombre: 'Cas' }
    ]);
  }

  obtenerPaises(): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/pais`);
    return of([
      { id: 'PE', nombre: 'PERÚ' },
      { id: 'BO', nombre: 'BOLIVIA' }
    ]);
  }

  obtenerDepartamentos(paisId: string | number): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/departamento?paisId=${paisId}`);
    if (paisId === 'PE') {
      return of([
        { id: '15', nombre: 'LIMA' },
        { id: '07', nombre: 'CALLAO' }
      ]);
    }
    return of([]);
  }

  obtenerProvincias(departamentoId: string | number): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/provincia?departamentoId=${departamentoId}`);
    if (departamentoId === '15') {
      return of([
        { id: '1501', nombre: 'LIMA' }
      ]);
    }
    return of([]);
  }

  obtenerDistritos(provinciaId: string | number): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/distrito?provinciaId=${provinciaId}`);
    if (provinciaId === '1501') {
      return of([
        { id: '150101', nombre: 'LIMA' },
        { id: '150102', nombre: 'ANCON' }
      ]);
    }
    return of([]);
  }

  // ======== Búsqueda de establecimiento ========
  buscarEstablecimiento(term: string): Observable<any[]> {
    // return this.http.get<any[]>(`${this.URL_BASE}/establecimiento?filtro=${term}`);
    const mock = [
      { id: 'EST-001', nombre: 'CSMI ANCÓN' },
      { id: 'EST-002', nombre: 'Hospital Central' }
    ];
    if (!term) return of(mock);
    const t = term.toLowerCase();
    return of(mock.filter(e => e.nombre.toLowerCase().includes(t)));
  }


}
