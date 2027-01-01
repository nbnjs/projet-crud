import { AfterViewInit, Component, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import * as L from 'leaflet';
import { MarkerClusterGroup } from 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import { CoordonneesService } from '../services/coordonnees.service';


@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class MapComponent implements AfterViewInit, OnDestroy {
  private map?: L.Map;
  private clusterGroup = new MarkerClusterGroup();
  private mapReady = signal(false);

  private readonly coordonneesService = inject(CoordonneesService);
  private readonly coordonnees = toSignal(this.coordonneesService.getAll(), { initialValue: [] });

  // On recupere la longitude et latitude depuis la BDD
  private readonly coord = computed(() =>
    this.coordonnees().map(({ latitude, longitude }) => ({
      latitude: Number(latitude),
      longitude: Number(longitude),
    })),
  );

  // On affiche tous les points sur la carte + on appel la biblio pour grouper les points quand ils sont assez proches
  constructor() {
    effect(() => {
      if (!this.mapReady()) return;

      const points = this.coord();
      this.clusterGroup.clearLayers();

      const markers = points.map((pt) =>
        L.marker([pt.latitude, pt.longitude]).bindPopup(
          `Lat: ${pt.latitude}, Lng: ${pt.longitude}`,
        ),
      );
      this.clusterGroup.addLayers(markers);
    });
  }

  ngAfterViewInit(): void {
    this.initMap();
    this.mapReady.set(true);
  }

  ngOnDestroy(): void {
    this.mapReady.set(false);
    this.map?.remove();
  }

  // Initialise la map vide
  private initMap(): void {
    this.map = L.map('map', {
      center: [47.3943, 0.6949],
      zoom: 12,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);

    this.map.addLayer(this.clusterGroup as unknown as L.Layer);
  }
}
