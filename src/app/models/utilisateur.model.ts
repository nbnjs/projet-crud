// Ce que le back renvoie
export interface UtilisateurResponse {
  id: number;
  nom: string;
  prenom: string;
  mail: string;
  username: string;
}

// Ce qu'on envoie pour créer ou modifier un utilisateur
export interface UtilisateurRequest {
  nom: string;
  prenom: string;
  mail: string;
  password?: string;   // facultatif, car si c'est un modif pas besoin, mais si c'est une creation le service du BE verifie de toute facon
  username: string;
}

// Version courte, utilisée à l'intérieur des réservations
export interface UtilisateurResume {
  id: number;
  username: string;
}