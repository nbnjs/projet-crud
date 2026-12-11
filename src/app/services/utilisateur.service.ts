import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UtilisateurRequest, UtilisateurResponse } from '../models/utilisateur.model';
import { UtilisateurLoguerResponse } from '../models/utilisateur-loguer.model';

@Injectable({ providedIn: 'root' })
export class UtilisateurService {
  private http = inject(HttpClient); // outils d'angular qui envoie les demandes au serveur
  private url = '/api/utilisateurs';

  getAll(): Observable<UtilisateurResponse[]> {
    return this.http.get<UtilisateurResponse[]>(this.url);
  }

  getById(id: number): Observable<UtilisateurResponse> {
    return this.http.get<UtilisateurResponse>(`${this.url}/${id}`);
  }

  getLongerById(id: number): Observable<UtilisateurLoguerResponse> {
    return this.http.get<UtilisateurLoguerResponse>(`${this.url}/loguer/${id}`);
  }
  create(utilisateur: UtilisateurRequest): Observable<UtilisateurResponse> {
    return this.http.post<UtilisateurResponse>(this.url, utilisateur);
  }

  update(id: number, utilisateur: UtilisateurRequest): Observable<UtilisateurResponse> {
    return this.http.put<UtilisateurResponse>(`${this.url}/${id}`, utilisateur);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}