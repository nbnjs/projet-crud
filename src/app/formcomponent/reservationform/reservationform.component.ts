
import { Component, Input, Output, EventEmitter, OnInit, OnChanges, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { ReservationResponse, ReservationRequest } from '../../models/reservation.model';
import { UtilisateurResponse } from '../../models/utilisateur.model';
import { Velo } from '../../models/velo.model';

import { ReservationService } from '../../services/reservation.service';
import { UtilisateurService } from '../../services/utilisateur.service';
import { VeloService } from '../../services/velo.service';

@Component({
  selector: 'app-reservationform',
  imports: [FormsModule],
  templateUrl: './reservationform.component.html',
  styleUrl: './reservationform.component.scss'
})
export class ReservationFormComponent implements OnInit, OnChanges {

  @Input() reservation: ReservationResponse | null = null;

  @Output() sauvegarde = new EventEmitter<void>();
  @Output() annulation = new EventEmitter<void>();

  private reservationService = inject(ReservationService);
  private utilisateurService = inject(UtilisateurService);
  private veloService = inject(VeloService);
  dateActuelle = (() => {
  const maintenant = new Date();
  maintenant.setMinutes(
    maintenant.getMinutes() - maintenant.getTimezoneOffset()
  );
  return maintenant.toISOString().slice(0, 16);
})();

  utilisateurs = signal<UtilisateurResponse[]>([]);
  velos = signal<Velo[]>([]);

  formData = this.formulaireVide();

  erreur = signal('');
  chargement = signal(false);

  ngOnInit(): void {

  this.utilisateurService.getAll().subscribe({
    next: utilisateurs => this.utilisateurs.set(utilisateurs),
    error: () => this.erreur.set('Impossible de charger les utilisateurs.')
  });

  this.veloService.getAll().subscribe({
    next: velos => this.velos.set(velos),
    error: () => this.erreur.set('Impossible de charger les vélos.')
  });
}

  ngOnChanges(): void {
    this.erreur.set('');

    this.formData = this.reservation
      ? {
          reservation: this.reservation.reservation,
          date_debut: this.reservation.date_debut,
          date_fin: this.reservation.date_fin,
          utilisateurId: this.reservation.utilisateur.id,
          veloId: this.reservation.velo.id
        }
      : this.formulaireVide();
  }

  enregistrer(): void {
    this.erreur.set('');
    this.chargement.set(true);

    const donnees: ReservationRequest = {
      reservation: this.formData.reservation,
      date_debut: this.formData.date_debut,
      date_fin: this.formData.date_fin,
      utilisateurId: this.formData.utilisateurId!,
      veloId: this.formData.veloId!
    };

    const requete$ = this.reservation
      ? this.reservationService.update(this.reservation.id, donnees)
      : this.reservationService.create(donnees);

    requete$.subscribe({
      next: () => {
        this.chargement.set(false);
        this.sauvegarde.emit();
      },
      error: (err: HttpErrorResponse) => {
        const messageBack = typeof err.error === 'string'
          ? err.error
          : err.error?.message;

        this.erreur.set(
          (err.status === 400 || err.status === 404) && messageBack
            ? messageBack
            : 'Erreur lors de l’enregistrement de la réservation.'
        );

        this.chargement.set(false);
      }
    });
  }

  private formulaireVide() {
    return {
      reservation: 1,
      date_debut: '',
      date_fin: '',
      utilisateurId: null as number | null,
      veloId: null as number | null
    };
  }
}
