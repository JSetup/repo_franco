import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-reset-password',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    InputTextModule,
    ButtonModule
  ],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {

  form: FormGroup;

  hasToken = false;

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {


    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [''],
      confirmPassword: ['']
    });


    this.route.paramMap.subscribe(params => {
      this.hasToken = !!params.get('token');
      if (this.hasToken) {
        this.form.get('email')?.disable();
        this.form.get('password')?.setValidators([Validators.required]);
        this.form.get('confirmPassword')?.setValidators([Validators.required]);
      }
    });


  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Reset data:', this.form.value);
    }
  }


}
