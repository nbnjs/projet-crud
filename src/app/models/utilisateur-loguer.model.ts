export interface UtilisateurLoguerRequest {
  username: string;
  mail: string;
  password: string;
}

export interface UtilisateurLoguerResponse {
  id: number;
  username: string;
  mail: string;
}