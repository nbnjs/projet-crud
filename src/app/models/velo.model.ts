import { Coordonnees } from "./coordonnees.model";
export interface Velo {
  id: number;
  nom: string;
  quantite: number;
  description: string;
  coordonnees: Coordonnees[];
}

// Version courte, utilisée à l'intérieur des réservations
export interface VeloResume {
  id: number;
  nom: string;
}