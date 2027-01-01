import { afterNextRender, Component, computed, effect, inject, input, linkedSignal, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { HttpClient, httpResource } from '@angular/common/http';
import { UtilisateurFormComponent } from '../formcomponent/utilisateurform/utilisateurform.component';
import { VeloFormComponent } from '../formcomponent/veloform/veloform.component';
import { CoordonneesFormComponent } from '../formcomponent/coordonneesform/coordonneesform.component';
import { ReservationFormComponent } from '../formcomponent/reservationform/reservationform.component';



type EntityRow = Record<string, unknown> & { id?: number | string };

// Les colonnes à afficher
const COLUMNS_BY_ENTITY: Record<string, string[]> = {
  coordonnees: ['id', 'latitude', 'longitude'],
  reservations: ['id', 'reservation', 'date_debut', 'date_fin'],
  utilisateurs: ['id', 'nom', 'prenom', 'mail', 'username'],
  velos: ['id', 'nom', 'quantite', 'description'],
};

@Component({
  selector: 'app-diplay-data',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    UtilisateurFormComponent,
    VeloFormComponent,
    CoordonneesFormComponent,
    ReservationFormComponent,
  ],
  templateUrl: './diplay-data.html',
  styleUrl: './diplay-data.css',
})
export class DiplayData {
  private http = inject(HttpClient);

  attribute = input.required<string>();

  attr = httpResource<EntityRow[]>(() => `/api/${this.attribute().toLowerCase()}`);

  // Détermine les colonnes de données à afficher selon l'entité
  columnsToDisplay = computed<string[]>(() => {
    const key = this.attribute().toLowerCase();
    // Si une configuration explicite existe on l'utilise
    if (COLUMNS_BY_ENTITY[key]) {
      return COLUMNS_BY_ENTITY[key];
    }
    // Sinon, on déduit les colonnes depuis les clés du premier élément reçu (ou [] si vide)
    const first = this.attr.value()?.[0];
    return first ? Object.keys(first) : [];
  });

  // On ajoute la colonne Action
  displayedColumns = computed<string[]>(() => [...this.columnsToDisplay(), 'actions']);

  name = computed(() => this.attribute().toLowerCase());
  // indique si le formulaire est ouvert
  formulaireOuvert = linkedSignal(() => {
    this.attribute();
    return false;
  });
  // indique quelle ligne on modifie
  selection = linkedSignal<EntityRow | null>(() => {
    this.attribute();
    return null;
  });

  dataSource = new MatTableDataSource<EntityRow>([]);
  paginator = viewChild(MatPaginator);

  length = signal(0);
  pageSize = signal(5);
  pageIndex = signal(0);
  pageSizeOptions = signal([5, 10, 25]);
  showPageSizeOptions = signal(true);
  showFirstLastButtons = signal(true);
  hidePageSize = signal(false);
  disabled = signal(false);

  constructor() {
    effect(() => {
      const rows = this.attr.value() ?? [];
      this.dataSource.data = rows;
      this.length.set(rows.length);
      this.pageIndex.set(0);
      if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
      }
    });

    afterNextRender(() => {
      const paginatorInstance = this.paginator();
      if (paginatorInstance) {
        this.dataSource.paginator = paginatorInstance;
      }
    });
  }

  onCreate(): void {
    // les champs sont vides
    this.selection.set(null);
    //formulaire ouvert
    this.formulaireOuvert.set(true);
  }

  onEdit(row: EntityRow): void {
    // memorise la ligne selecctionner qui sera envoyer a l'enfant pour le pre remplissage
    this.selection.set(row);
    this.formulaireOuvert.set(true);
  }

  // bouton Annuler : on ferme le formulaire
  fermerFormulaire(): void {
    this.formulaireOuvert.set(false);
  }

  // après un enregistrement réussi : on ferme et on recharge la liste
  apresSauvegarde(): void {
    this.fermerFormulaire();
    this.attr.reload();
  }

  // Pour supprimer une ligne dans le back et le front
  onDelete(row: EntityRow): void {
    const id = row.id ?? (row as Record<string, unknown>)['uuid'];
    if (id == null) {
      console.warn('Aucun identifiant trouvé sur la ligne', row);
      return;
    }
    const url = `/api/${this.name()}/${id}`;
    this.http.delete<void>(url).subscribe({
      next: () => {
        const updated = this.dataSource.data.filter((item) => item !== row);
        this.dataSource.data = updated;
        this.length.set(updated.length);
        this.attr.reload();
      },
      error: (err) => {
        console.error('Erreur suppression', url, err);
      },
    });
  }

  // Pour la pagination
  handlePageEvent(event: PageEvent): void {
    this.length.set(event.length);
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);
  }
}
