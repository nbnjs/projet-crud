
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  erreur = signal('');

  seConnecter(): void {
    this.erreur.set('');

    this.auth.connecter(this.username, this.password).subscribe({
      next: () => {
        this.router.navigate(['/liste/velos']);
      },
      error: err => {
        this.erreur.set(
          typeof err.error === 'string'
            ? err.error
            : err.error?.message ?? 'Une erreur est survenue.'
        );
      }
    });
  }
}
