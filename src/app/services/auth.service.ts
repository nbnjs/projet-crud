import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UtilisateurLoguerResponse } from '../models/utilisateur-loguer.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  // relu au démarrage pour rester connecté après un rafraîchissement
  utilisateurConnecte = signal<UtilisateurLoguerResponse | null>(
    JSON.parse(localStorage.getItem('utilisateur') ?? 'null')
  );

  connecter(username: string, password: string): Observable<UtilisateurLoguerResponse> {
    return this.http.post<UtilisateurLoguerResponse>('/api/auth/login', { username, password }).pipe(
      tap(u => {
        this.utilisateurConnecte.set(u);
        localStorage.setItem('utilisateur', JSON.stringify(u));  // pas le mot de passe
      })
    );
  }

  deconnecter(): void {
    this.utilisateurConnecte.set(null);
    localStorage.removeItem('utilisateur');
  }
}