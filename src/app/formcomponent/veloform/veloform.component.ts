import { Component, Input, Output, EventEmitter, OnChanges, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { Velo } from '../../models/velo.model';
import { VeloService } from '../../services/velo.service';

@Component({
  selector: 'app-veloform',
  imports: [FormsModule],
  templateUrl: './veloform.component.html',
  styleUrl: './veloform.component.scss'
})
export class VeloFormComponent implements OnChanges {

  @Input() velo: Velo | null = null;
  @Output() sauvegarde = new EventEmitter<void>();
  @Output() annulation = new EventEmitter<void>();

  private veloService = inject(VeloService);

  formData = this.formulaireVide();
  erreur = signal('');
  chargement = signal(false);

  ngOnChanges(): void {
    this.erreur.set('');
    this.formData = this.velo
      ? {
          nom: this.velo.nom,
          quantite: this.velo.quantite,
          description: this.velo.description
        }
      : this.formulaireVide();
  }

  enregistrer(): void {
    this.erreur.set('');
    this.chargement.set(true);

    const donnees: Velo = {
      id: this.velo?.id ?? 0,        // ignoré par le mapper à la création
      nom: this.formData.nom,
      quantite: this.formData.quantite,
      description: this.formData.description,
      coordonnees: []                // gérées par le formulaire des coordonnées
    };

    const requete$ = this.velo
      ? this.veloService.update(this.velo.id, donnees)
      : this.veloService.create(donnees);

    requete$.subscribe({
      next: () => {
        this.chargement.set(false);
        this.sauvegarde.emit();
      },
      error: (err: HttpErrorResponse) => {
        const messageBack = typeof err.error === 'string' ? err.error : err.error?.message;
        this.erreur.set((err.status === 400 || err.status === 404) && messageBack
          ? messageBack
          : 'Erreur lors de l’enregistrement du vélo.');
        this.chargement.set(false);
      }
    });
  }

  private formulaireVide() {
    return { nom: '', quantite: 0, description: '' };
  }
}