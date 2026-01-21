import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {

  perfil = {
    nombre: 'Andres Sain Anacona Chavarro',
    rango: 'Junior Developer',
    id: '88-X9-LQ',
    status: 'ACTIVE',
    imagen: null
  };
  
}
