
// Permet d'utiliser inject() pour récupérer des services Angular
import { inject } from '@angular/core';

// CanActivateFn : type d'un guard qui contrôle l'accès à une route
// Router : permet de gérer les redirections
import { CanActivateFn, Router } from '@angular/router';

// Notre service qui contient les informations de connexion
import { AuthService } from '../services/auth.service';

// Création du guard qui sera utilisé dans app.routes.ts
export const authGuard: CanActivateFn = () => {

  // Récupère le service d'authentification
  const auth = inject(AuthService);

  // Récupère le système de navigation Angular
  const router = inject(Router);

  // Vérifie si un utilisateur est connecté
  return auth.utilisateurConnecte()

    // Si un utilisateur est connecté, autorise l'accès à la page
    ? true

    // Sinon, redirige l'utilisateur vers la page de connexion
    : router.createUrlTree(['/login']);
};
