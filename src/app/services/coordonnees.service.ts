import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Coordonnees } from '../models/coordonnees.model';

@Injectable({ providedIn: 'root' })
export class CoordonneesService {
  private http = inject(HttpClient); // outils d'angular qui envoie les demandes au serveur
  private url = '/api/coordonnees';

  getAll(): Observable<Coordonnees[]> {
    return this.http.get<Coordonnees[]>(this.url);
  }

  getById(id: number): Observable<Coordonnees> {
    return this.http.get<Coordonnees>('${this.url}/${id}');
  }

  Create(coordonnees: Coordonnees): Observable<Coordonnees> {
    return this.http.post<Coordonnees>(this.url, coordonnees);
  }

  Update(id: number, coordonnees: Coordonnees): Observable<Coordonnees> {
    return this.http.put<Coordonnees>('${this.url}/${id}', coordonnees);
  }

  Delete(id: number): Observable<void> {
    return this.http.delete<void>('${this.url}/${id}');
  }
}
