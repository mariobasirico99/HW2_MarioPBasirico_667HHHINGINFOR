import { CommonModule } from '@angular/common';
import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Immobile } from '../shared/model/immobile.model';
@Component({
  selector: 'app-property-detail',
  imports: [CommonModule, MatIconModule, MatChipsModule, MatDividerModule],
  templateUrl: './property-detail.html',
  styleUrl: './property-detail.scss'
})
export class PropertyDetail {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { row: Immobile }) {}
  caratteristiche = [
    { icon: 'apartment', label: 'Tipologia', value: 'Appartamento | Intera proprietà | Classe media' },
    { icon: 'stairs', label: 'Piano', value: '1' },
    { icon: 'elevator', label: 'Ascensore', value: 'No' },
    { icon: 'meeting_room', label: 'Locali', value: '3' },
    { icon: 'restaurant', label: 'Cucina', value: 'Cucina abitabile' },
    { icon: 'weekend', label: 'Arredato', value: 'No' },
    { icon: 'deck', label: 'Terrazzo', value: 'No' },
    { icon: 'ac_unit', label: 'Climatizzazione', value: 'Autonomo, freddo/caldo' },
  ];

  caratteristicheDx = [
    { icon: 'description', label: 'Contratto', value: 'Vendita' },
    { icon: 'business', label: 'Piani edificio', value: '4' },
    { icon: 'straighten', label: 'Superficie', value: '88 m²' },
    { icon: 'king_bed', label: 'Camere da letto', value: '2' },
    { icon: 'bathtub', label: 'Bagni', value: '1' },
    { icon: 'balcony', label: 'Balcone', value: 'Sì' },
    { icon: 'local_fire_department', label: 'Riscaldamento', value: 'Centralizzato, a radiatori, alimentato a gas' },
  ];

  altreCaratteristiche = [
    'Armadio a muro',
    'Esposizione esterna',
    'Fibra ottica',
    'Infissi esterni in doppio vetro / legno',
    'Porta blindata',
    'Impianto TV centralizzato'
  ];

  @ViewChild('captureContainer') captureContainer!: ElementRef;
async downloadPdf() {
    const element = this.captureContainer.nativeElement;

    // 1️⃣ Espandi il contenitore per catturare tutto
    const originalHeight = element.style.height;
    const originalOverflow = element.style.overflow;

    element.style.height = element.scrollHeight + 'px';
    element.style.overflow = 'visible';

    // 2️⃣ Attendi il rendering di Angular (necessario se ci sono *ngFor/virtual scroll)
    await new Promise(resolve => setTimeout(resolve, 500));

    // 3️⃣ Cattura con html2canvas
    html2canvas(element, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgProps = pdf.getImageProperties(imgData);
      const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

      let heightLeft = imgHeight;
      let position = 0;

      // 4️⃣ Aggiungi prima pagina
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;

      // 5️⃣ Aggiungi altre pagine se necessario
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      // 6️⃣ Scarica il PDF
      pdf.save(this.data.row.indirizzo+'.pdf');

      // 7️⃣ Ripristina lo stile originale
      element.style.height = originalHeight;
      element.style.overflow = originalOverflow;
    });
  }

}