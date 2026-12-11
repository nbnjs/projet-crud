import { UtilisateurResume } from './utilisateur.model';
import { VeloResume } from './velo.model';

// Ce que le back renvoie
export interface ReservationResponse {
  id: number;
  reservation: number;
  date_debut: string;
  date_fin: string;
  utilisateur: UtilisateurResume;
  velo: VeloResume;
}

// Ce qu'on envoie pour créer ou modifier une réservation
export interface ReservationRequest {
  reservation: number;
  date_debut: string;
  date_fin: string;
  utilisateurId: number;
  veloId: number;
}