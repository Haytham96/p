import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { InputComponent } from '../../../shared/components/input/input.component';
import { AuthService } from '../services/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly cookieService = inject(CookieService);
  private readonly router = inject(Router);

  verfyEmail!: FormGroup;
  verfyCode!: FormGroup;
  resetPassword!: FormGroup;

  step: number = 1;
  ngOnInit(): void {
    this.initForm();
  }
  initForm(): void {
    this.verfyCode = this.fb.group({
      resetCode: [
        null,
        [Validators.required, Validators.pattern(/^\w{4,10}$/)],
      ],
    });
    this.verfyEmail = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
    });
    this.resetPassword = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      newPassword: [
        null,
        [Validators.required, Validators.pattern(/^\w{6,}$/)],
      ],
    });
  }

  formStep1(): void {
    if (this.verfyEmail.valid) {
      this.authService.submitVerifyEmail(this.verfyEmail.value).subscribe({
        next: (res) => {
          console.log(res);
          this.step = 2;
        },
      });
    }
  }

  formStep2(): void {
    if (this.verfyCode.valid) {
      this.authService.submitVerifyCode(this.verfyCode.value).subscribe({
        next: (res) => {
          console.log(res);
          this.step = 3;
        },
      });
    }
  }

  formStep3(): void {
    if (this.resetPassword.valid) {
      this.authService.submitResetPassword(this.resetPassword.value).subscribe({
        next: (res) => {
          console.log(res);
          this.cookieService.set('token', res.token);
          this.router.navigate(['/home']);
        },
      });
    }
  }
}
