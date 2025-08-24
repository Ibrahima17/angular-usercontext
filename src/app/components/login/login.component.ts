import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { firstValueFrom } from 'rxjs';
import { UserContextService } from '../../services/user-context.service'
import { UserService } from '../../services/user.service'; // Ajouté

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private userCtx: UserContextService,
    private userService: UserService // Ajouté
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {

    this.submitted = true;
    if (this.loginForm.invalid) {
      return;
    }

    const { email, password } = this.loginForm.value;
    this.authService.login({ email, password }).subscribe({
      next: async () => {
        try {
          const me = await firstValueFrom(this.userService.getProfile());
          this.userCtx.setUser({ id: me.id, name: me.name, email: me.email });
        } catch { /* tolérant */ }
        this.router.navigate(['/home']);
      },
      error: (error) => {
        this.errorMessage = error.message || 'Login failed';
      }
    });

    // console.log('Login form submitted:', this.loginForm.value);
    // this.router.navigate(['/home']);
  }
}
