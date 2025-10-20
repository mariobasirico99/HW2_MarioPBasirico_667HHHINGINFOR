import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Immobile } from '../../model/immobile.model';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './timeline.html',
  styleUrls: ['./timeline.scss']
})
export class Timeline {
  @Input() row : Immobile | undefined;
  events: TimelineEvent[] = [
    {
      date: '2025-01-15',
      title: 'Nuovo incarico immobiliare',
      description: 'Assegnato un nuovo appartamento in gestione a Milano.',
      icon: 'home'
    },
    {
      date: '2025-02-02',
      title: 'Visita programmata',
      description: 'Un potenziale cliente visiterà l’immobile il 5 Febbraio.',
      icon: 'event'
    },
    {
      date: '2025-03-10',
      title: 'Trattativa in corso',
      description: 'Il cliente ha fatto una proposta d’acquisto.',
      icon: 'handshake'
    },
    {
      date: '2025-04-05',
      title: 'Vendita completata',
      description: 'L’immobile è stato venduto con successo!',
      icon: 'check_circle'
    }
  ];
}