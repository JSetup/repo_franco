import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ThemeToogleButtonComponent } from '../../../admin/shared/components/theme-toogle-button/theme-toogle-button.component';
import { RouterLink, RouterModule } from "@angular/router";
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/user';
import { catchError, tap, throwError } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    InputTextModule,
    ButtonModule,
    ThemeToogleButtonComponent,
    RouterLink,
    RouterModule,
    ButtonModule
],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  form: FormGroup;
  isLoading = false;
  errorMessage: string | null = null;
  returnUrl: string | null = null;
  
  constructor(private fb: FormBuilder, private router: Router,
        private authService: AuthService, // <-- Inyecta el servicio
        private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      usuario: ['', [Validators.required]],
      clave: ['', Validators.required]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'];
  }

  onSubmit() {
    if (this.form.valid) {
      // console.log('Login data:', this.form.value);
    }
  }

  ngOnInit(): void {
    console.log("LoginComponent initialized");
    // if (this.authService.isAuthenticated()) {
    //   this.router.navigate(['/admin']);
    // }      
  }

  logIn(){
    // Valida que el formulario sea correcto antes de continuar
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Muestra errores si los campos están vacíos
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;

    const credentials: LoginRequest = this.form.value;

    this.authService.login(credentials).pipe(
      tap(() => {
        // Navega a la página de admin en caso de éxito
        this.router.navigate(['/admin']);
        debugger
        if (this.returnUrl) {
          console.log('Navigating to returnUrl:', this.returnUrl);
          this.router.navigateByUrl(this.returnUrl);
        }
      }),
      catchError(error => {
        // --- Manejo de Errores (OWASP: No dar pistas al atacante) ---
        // Muestra un mensaje genérico para evitar enumeración de usuarios.
        this.errorMessage = 'Usuario o contraseña incorrectos.';
        console.log('Error de autenticación:', error); 
        this.isLoading = false;

        return throwError(() => error);
      })
    ).subscribe({
      // El complete se asegura de que el loading se detenga incluso si tap no se ejecuta
      complete: () => {
        
        this.isLoading = false;
      }
    });
  }
}
