import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Velo } from '../models/velo.model';

@Injectable({ providedIn: 'root' })
export class VeloService {
  private http = inject(HttpClient);
  private url = '/api/velos';

  getAll(): Observable<Velo[]> {
    return this.http.get<Velo[]>(this.url);
  }

  getById(id: number): Observable<Velo> {
    return this.http.get<Velo>(`${this.url}/${id}`);
  }

  Create(velo: Velo): Observable<Velo> {
    return this.http.post<Velo>(this.url, velo);
  }

  Update(id: number, velo: Velo): Observable<Velo> {
    return this.http.put<Velo>(`${this.url}/${id}`, velo);
  }

  Delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
