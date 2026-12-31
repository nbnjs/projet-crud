
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuthService } from './services/auth.service';

interface NavItem {
  label: string;
  link: string;
  dividerAfter?: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private auth = inject(AuthService);

  // Routes où le menu ne doit pas apparaître
  private readonly hiddenMenuRoutes = ['/', '/login'];

  // Récupération de l'URL actuelle
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  // Affichage ou masquage du menu
  protected readonly showMenu = computed(() => {
    const url = (this.currentUrl() || '').split('?')[0].split('#')[0];
    return !this.hiddenMenuRoutes.some(
      (route) => url === route || url.startsWith(`${route}/`)
    );
  });

  // Liens du menu
  protected readonly navItems: NavItem[] = [
    { label: 'Coordonnees', link: '/liste/coordonnees' },
    { label: 'Reservation', link: '/liste/reservations' },
    { label: 'Utilisateur', link: '/liste/utilisateurs' },
    { label: 'Velo', link: '/liste/velos', dividerAfter: true },
    { label: 'map', link: '/map' },
  ];

  // Déconnexion
  seDeconnecter(): void {
    this.auth.deconnecter();
    this.router.navigate(['/login']);
  }
}

