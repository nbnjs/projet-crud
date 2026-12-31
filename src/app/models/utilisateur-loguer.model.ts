export interface UtilisateurLoguerRequest {
  username: string;
  password: string;
}

export interface UtilisateurLoguerResponse {
  id: number;
  username: string;
  mail: string;
}