import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  UtilisateurRequest,
  UtilisateurResponse
} from '../../models/utilisateur.model';

import { UtilisateurService } from '../../services/utilisateur.service';

@Component({
  selector: 'app-utilisateurform',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './utilisateurform.component.html',
  styleUrl: './utilisateurform.component.scss'
})
export class UtilisateurFormComponent implements OnChanges {

  // Utilisateur reçu du composant parent
  @Input() utilisateur: UtilisateurResponse | null = null;

  // Événements envoyés au composant parent
  @Output() sauvegarde = new EventEmitter<void>();
  @Output() annulation = new EventEmitter<void>();

  // Données saisies dans le formulaire
  formData: UtilisateurRequest = {
    nom: '',
    prenom: '',
    mail: '',
    username: '',
    password: ''
  };

  erreur = '';
  chargement = false;

  constructor(private utilisateurService: UtilisateurService) {}

  // Appelée lorsque l'utilisateur reçu en Input change
  ngOnChanges(): void {

    if (this.utilisateur) {

      // Mode modification : préremplir le formulaire
      this.formData = {
        nom: this.utilisateur.nom,
        prenom: this.utilisateur.prenom,
        mail: this.utilisateur.mail,
        username: this.utilisateur.username,
        password: ''
      };

    } else {

      // Mode ajout : formulaire vide
      this.formData = {
        nom: '',
        prenom: '',
        mail: '',
        username: '',
        password: ''
      };
    }
  }

  enregistrer(): void {

    this.erreur = '';
    this.chargement = true;

    const donnees: UtilisateurRequest = { ...this.formData };

    if (this.utilisateur) {

      // MODIFICATION
      this.utilisateurService
        .update(this.utilisateur.id, donnees)
        .subscribe({
          next: () => {
            this.chargement = false;
            this.sauvegarde.emit();
          },
          error: () => {
            this.erreur = 'Erreur lors de la modification de l’utilisateur.';
            this.chargement = false;
          }
        });

    } else {

      // AJOUT
      this.utilisateurService
        .create(donnees)
        .subscribe({
          next: () => {
            this.chargement = false;
            this.sauvegarde.emit();
          },
          error: () => {
            this.erreur = 'Erreur lors de la création de l’utilisateur.';
            this.chargement = false;
          }
        });
    }
  }
}