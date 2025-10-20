import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../core/services/auth.service';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Immobile } from '../shared/model/immobile.model';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Toolbar } from "../core/components/toolbar/toolbar";
import { Timeline } from "../shared/components/timeline/timeline";
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../shared/components/confirm-dialog/confirm-dialog';
import { PropertyDetail } from '../property-detail/property-detail';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';


@Component({
selector: 'app-home',
standalone: true,
imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatGridListModule, MatIconModule, MatTableModule,
    MatPaginatorModule, MatSortModule, MatTooltipModule, Toolbar, MatOptionModule, FormsModule,
    MatInputModule,
    MatSelectModule,],
templateUrl: './home.html',
styleUrls: ['./home.scss']
})
export class HomeComponent implements AfterViewInit, OnInit {
  window: any;
  constructor(public auth: AuthService, private readonly dialog: MatDialog) {}
  filterValues = {
    id: '',
    zona: '',
    assegnato: '',
    prezzoMin: null,
    prezzoMax: null
  };

  uniqueZonas: string[] = [];
  uniqueAssegnati: string[] = [];

  displayedColumns: string[] = ['id','zona','indirizzo','metriQuadri', 'prezzo', 'assegnato','roi', 'azioni'];
  dataSource = new MatTableDataSource<Immobile>(
    [
      { id: '1', indirizzo: 'Via Roma 1, Milano', metriQuadri: 85, prezzo: 350000, roi: 5.2, assegnato: 'Mario Rossi', zona: 'Milano Centro', linkSito: 'https://www.immobiliare.it/annuncio/123456789/', note: 'Appartamento ristrutturato di recente.' },
      { id: '2', indirizzo: 'Corso Venezia 10, Milano', metriQuadri: 120, prezzo: 550000, roi: 4.8, assegnato: 'Luca Bianchi', zona: 'Milano Centro', linkSito: 'https://www.immobiliare.it/annuncio/987654321/', note: 'Vista panoramica sulla città.' },
      { id: '3', indirizzo: 'Via Torino 5, Milano', metriQuadri: 60, prezzo: 250000, roi: 6.0, assegnato: '', zona: 'Milano Centro', linkSito: 'https://www.immobiliare.it/annuncio/456789123/', note: 'Ottimo per investimento.' },
      { id: '4', indirizzo: 'Piazza Duomo 3, Milano', metriQuadri: 95, prezzo: 450000, roi: 5.5, assegnato: 'Giulia Verdi', zona: 'Milano Centro', linkSito: 'https://www.immobiliare.it/annuncio/321654987/', note: 'Posizione centrale.' },
      { id: '5', indirizzo: 'Via Manzoni 12, Milano', metriQuadri: 110, prezzo: 600000, roi: 4.9, assegnato: '', zona: 'Milano Centro', linkSito: 'https://www.immobiliare.it/annuncio/654987321/', note: 'Appartamento di lusso.' },
      { id: '6', indirizzo: 'Viale Monza 20, Milano', metriQuadri: 70, prezzo: 300000, roi: 5.8, assegnato: 'Marco Neri', zona: 'Milano Est', linkSito: 'https://www.immobiliare.it/annuncio/789123456/', note: 'Ottimi collegamenti con i mezzi pubblici.' },
      { id: '7', indirizzo: 'Via Padova 15, Milano', metriQuadri: 80, prezzo: 320000, roi: 5.6, assegnato: '', zona: 'Milano Est', linkSito: 'https://www.immobiliare.it/annuncio/159753486/', note: 'Zona tranquilla e residenziale.' },
      { id: '8', indirizzo: 'Piazza Loreto 8, Milano', metriQuadri: 90, prezzo: 400000, roi: 5.3, assegnato: 'Anna Galli', zona: 'Milano Est', linkSito: 'https://www.immobiliare.it/annuncio/357951486/', note: 'Vicino a negozi e servizi.' },
      { id: '9', indirizzo: 'Via Sempione 25, Milano', metriQuadri: 100, prezzo: 480000, roi: 5.0, assegnato: '', zona: 'Milano Nord', linkSito: 'https://www.immobiliare.it/annuncio/258456789/', note: 'Appartamento con ampio terrazzo.' },
      { id: '10', indirizzo: 'Corso Garibaldi 30, Milano', metriQuadri: 130, prezzo: 650000, roi: 4.7, assegnato: 'Sara Russo', zona: 'Milano Nord', linkSito: 'https://www.immobiliare.it/annuncio/147852369/', note: 'Design moderno e finiture di pregio.' }
    ]
  );

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  ngOnInit() {
    // Estrai valori unici per select
    this.uniqueZonas = [...new Set(this.dataSource.data.map(d => d.zona))];
    this.uniqueAssegnati = [...new Set(this.dataSource.data.map(d => d.assegnato))];

    // Configura filtro custom
    this.dataSource.filterPredicate = (data, filter) => {
      const f = JSON.parse(filter);

      const matchesId = !f.id || data.id.toString().includes(f.id);
      const matchesZona = !f.zona || data.zona === f.zona;
      const matchesAssegnato = !f.assegnato || data.assegnato === f.assegnato;
      const matchesPrezzoMin = !f.prezzoMin || data.prezzo >= f.prezzoMin;
      const matchesPrezzoMax = !f.prezzoMax || data.prezzo <= f.prezzoMax;

      return matchesId && matchesZona && matchesAssegnato && matchesPrezzoMin && matchesPrezzoMax;
    };
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter() {
    this.dataSource.filter = JSON.stringify(this.filterValues);
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  // Azioni mock
  linkImmobile(row: Immobile) { window.open('https://www.immobiliare.it', '_blank'); }
  onEdit(row: Immobile) { console.log('Edit', row); }
  assegnaImmobile(row: Immobile) { 
    this.dialog.open(ConfirmDialog, {
      width: '600px',
      height: '280px',
      panelClass: 'custom-user-dialog', // questa classe sarà sul container
      data: { "message": `Sei sicuro di voler assegnare l'immobile "${row.indirizzo}"?`, "title": "Conferma Assegnazione" },
    });
   }
  dettaglio(row: Immobile) { 
    this.dialog.open(PropertyDetail, {
      width: '1300px',
      height: '600px',
      panelClass: 'custom-user-dialog', // questa classe sarà sul container
      data: { row },
    });
   }
}