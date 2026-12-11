import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReservationRequest, ReservationResponse} from '../models/reservation.model';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient); // outils d'angular qui envoie les demandes au serveur
  private url = '/api/reservations';

  getAll(): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(this.url);
  }

  getById(id: number): Observable<ReservationResponse> {
    return this.http.get<ReservationResponse>('${this.url}/${id}');
  }

  Create(reservation: ReservationRequest): Observable<ReservationResponse>{
    return this.http.post<ReservationResponse>(this.url, reservation);
  }

  Update(id: number, reservation: ReservationRequest): Observable<ReservationResponse>{
    return this.http.put<ReservationResponse>('${this.url}/${id}', reservation);
  }

  Delete(id: number): Observable<void> {
    return this.http.delete<void>('${this.url}/${id}');
  }


}