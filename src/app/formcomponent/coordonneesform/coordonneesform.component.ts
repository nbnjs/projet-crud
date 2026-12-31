import { Component, Input, Output, EventEmitter, OnChanges, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { Coordonnees } from '../../models/coordonnees.model';
import { Velo } from '../../models/velo.model';
import { CoordonneesService } from '../../services/coordonnees.service';
import { VeloService } from '../../services/velo.service';

@Component({
  selector: 'app-coordonneesform',
  imports: [FormsModule],
  templateUrl: './coordonneesform.component.html',
  styleUrl: './coordonneesform.component.scss'
})
export class CoordonneesFormComponent implements OnInit, OnChanges {

  @Input() coordonnees: Coordonnees | null = null;
  @Output() sauvegarde = new EventEmitter<void>();
  @Output() annulation = new EventEmitter<void>();

  private coordonneesService = inject(CoordonneesService);
  private veloService = inject(VeloService);

  velos = signal<Velo[]>([]);
  formData = this.formulaireVide();
  erreur = signal('');
  chargement = signal(false);

  ngOnInit(): void {
    this.veloService.getAll().subscribe({
      next: velos => this.velos.set(velos),
      error: () => this.erreur.set('Impossible de charger les vélos.')
    });
  }

  ngOnChanges(): void {
    this.erreur.set('');
    this.formData = this.coordonnees
      ? {
          latitude: this.coordonnees.latitude,
          longitude: this.coordonnees.longitude,
          veloId: this.coordonnees.veloId
        }
      : this.formulaireVide();
  }

  enregistrer(): void {
    this.erreur.set('');
    this.chargement.set(true);

    const donnees: Coordonnees = {
      id: this.coordonnees?.id ?? 0,
      latitude: this.formData.latitude,
      longitude: this.formData.longitude,
      veloId: this.formData.veloId!   // obligatoire dans le formulaire
    };

    const requete$ = this.coordonnees
      ? this.coordonneesService.update(this.coordonnees.id, donnees)
      : this.coordonneesService.create(donnees);

    requete$.subscribe({
      next: () => {
        this.chargement.set(false);
        this.sauvegarde.emit();
      },
      error: (err: HttpErrorResponse) => {
        const messageBack = typeof err.error === 'string' ? err.error : err.error?.message;
        this.erreur.set((err.status === 400 || err.status === 404) && messageBack
          ? messageBack
          : 'Erreur lors de l’enregistrement des coordonnées.');
        this.chargement.set(false);
      }
    });
  }

  private formulaireVide() {
    return { latitude: '', longitude: '', veloId: null as number | null };
  }
}