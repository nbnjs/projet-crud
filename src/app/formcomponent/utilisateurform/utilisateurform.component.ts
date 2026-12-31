import { Component, Input, Output, EventEmitter, OnChanges, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Observable } from 'rxjs';

import { UtilisateurRequest, UtilisateurResponse } from '../../models/utilisateur.model';
import { UtilisateurService } from '../../services/utilisateur.service';

@Component({
  selector: 'app-utilisateurform',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './utilisateurform.component.html',
  styleUrl: './utilisateurform.component.scss'
})
export class UtilisateurFormComponent implements OnChanges {

  @Input() utilisateur: UtilisateurResponse | null = null;
  @Output() sauvegarde = new EventEmitter<void>();
  @Output() annulation = new EventEmitter<void>();

  formData: UtilisateurRequest = this.formulaireVide();
  erreur = signal('');
  chargement = signal(false);

  constructor(private utilisateurService: UtilisateurService) {}

  ngOnChanges(): void {
    this.erreur.set('');
    this.formData = this.utilisateur
      ? {
          nom: this.utilisateur.nom,
          prenom: this.utilisateur.prenom,
          mail: this.utilisateur.mail,
          username: this.utilisateur.username,
          password: ''
        }
      : this.formulaireVide();
  }

  enregistrer(form: NgForm): void {
    this.erreur.set('');
    this.chargement.set(true);

    const modification = this.utilisateur !== null;
    const requete$: Observable<unknown> = this.utilisateur
      ? this.utilisateurService.update(this.utilisateur.id, { ...this.formData })
      : this.utilisateurService.create({ ...this.formData });

    requete$.subscribe({
      next: () => {
        this.chargement.set(false);
        if (!modification) {
          form.resetForm();
        }
        this.sauvegarde.emit();
      },
      error: (err: HttpErrorResponse) => {
        const messageBack = typeof err.error === 'string' ? err.error : err.error?.message;
        this.erreur.set((err.status === 400 || err.status === 404) && messageBack
          ? messageBack
          : 'Erreur lors de l’enregistrement de l’utilisateur.');
        this.chargement.set(false);
      }
    });
  }

  private formulaireVide(): UtilisateurRequest {
    return { nom: '', prenom: '', mail: '', username: '', password: '' };
  }
}