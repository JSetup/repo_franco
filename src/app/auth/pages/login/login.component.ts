import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ThemeToogleButtonComponent } from '../../../admin/shared/components/theme-toogle-button/theme-toogle-button.component';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    InputTextModule,
    ButtonModule,
    ThemeToogleButtonComponent,
    RouterLink,
    RouterModule
],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  form: FormGroup;  

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      // console.log('Login data:', this.form.value);
    }
  }

  ngOnInit(): void {
      
  }

  LogIn(){
    this.router.navigate(['/admin']);
  }
}
