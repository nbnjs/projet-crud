import { afterNextRender, Component, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { HttpClient, httpResource } from '@angular/common/http';

type EntityRow = Record<string, unknown> & { id?: number | string };

const COLUMNS_BY_ENTITY: Record<string, string[]> = {
  coordonnees: ['id', 'latitude', 'longitude'],
  reservations: ['id', 'reservation', 'date_debut', 'date_fin'],
  utilisateurs: ['id', 'nom', 'prenom', 'mail', 'username'],
  velos: ['id', 'nom', 'quantite', 'description'],
};

@Component({
  selector: 'app-diplay-data',
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './diplay-data.html',
  styleUrl: './diplay-data.css',
})
export class DiplayData {
  private http = inject(HttpClient);

  attribute = input.required<string>();

  attr = httpResource<EntityRow[]>(() => `/api/${this.attribute().toLowerCase()}`);

  columnsToDisplay = computed<string[]>(() => {
    const key = this.attribute().toLowerCase();
    if (COLUMNS_BY_ENTITY[key]) {
      return COLUMNS_BY_ENTITY[key];
    }
    const first = this.attr.value()?.[0];
    return first ? Object.keys(first) : [];
  });

  displayedColumns = computed<string[]>(() => [...this.columnsToDisplay(), 'actions']);

  name = computed(() => this.attribute().toLowerCase());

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

  onCreate(): void {}

  onEdit(row: EntityRow): void {
    console.log('Modifier', this.name(), row);
  }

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

  handlePageEvent(event: PageEvent): void {
    this.length.set(event.length);
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);
  }
}
