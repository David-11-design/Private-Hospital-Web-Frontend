import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { AuthRequest } from '../request/index.request';
import { Router } from '@angular/router';

import { InputC } from '../../shared/components/input/input';
import { Label } from '../../shared/components/label/label';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [
    FormsModule,
    InputC,
    Label,],
  templateUrl: './auth.componet.html',
  styleUrl: './auth.componet.css',
})
export class AuthComponet {
  username: string = '';
  password: string = '';
  alertMessage = signal(false);
  fieldsEmpty = signal(false);
  usernameRequired = signal(false);
  passwordRequired = signal(false);
  message: string = '';
  systemError: boolean = false;
  showPassword: boolean = false;

  constructor(
    private readonly authService: AuthService,
    private router: Router) { }

  authComponent() {
    const user = [this.username, this.password];

    if (this.validateFields(user)) { return; }

    const authRequest: AuthRequest = { Username: this.username.trim(), PasswordHash: this.password.trim() };
    this.authService.postAuthService(authRequest).subscribe({
      next: (response) => {
        /* Handle successful authentication */
        switch (response.roleId) {
          case 1:
            this.router.navigate(['/admin']);
            break;
          case 2:
            this.router.navigate(['/receptionist']);
            break;
          case 3:
            this.router.navigate(['/doctor']);
            break;

          default:
            break;
        }
      },
      error: (error) => {
        if (error.status === 401) {
          this.alertMessage.set(true);
          this.message = 'Credenciales inválidas';
          this.containerAlert();
        };
        /* Handle other errors */
      }
    });
  }

  validateFields(data: string[]) {
    let confi = false;
    const validate = data.filter(field => field.trim() === '').length;
    validate === 2 ? (this.usernameRequired.set(true), this.passwordRequired.set(true), confi = true) : false;
    if (!confi) {
      if (data[0].trim() === '' && data[1].trim() !== '') {
        this.usernameRequired.set(true);
        confi = true;
      } else if (data[0].trim() !== '' && data[1].trim() === '') {
        this.passwordRequired.set(true);
        confi = true;
      }
    }

    return confi;
  }

  isAuthFieldActive(event: Event): void {
    const names = ['username', 'password'];
    const inputElement = event.target as HTMLInputElement;
    switch (inputElement.name) {
      case names[0]:
        this.usernameRequired.set(false);
        break;
      case names[1]:
        this.passwordRequired.set(false);
        break;
    }
  }

  showPasswordTaggle() {
    this.showPassword = !this.showPassword;
  }

  containerAlert() {
    setTimeout(() => {
      this.alertMessage.set(false);
    }, 4000);
  }
}
