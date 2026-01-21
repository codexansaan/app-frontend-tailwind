import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para algunas funciones de Angular

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css'
})
export class FeaturesComponent {
  
  // Lista de tus habilidades o servicios
  modulos = [
    { 
      id: '01', 
      titulo: 'Frontend Architecture', 
      desc: 'Desarrollo de interfaces reactivas con Angular y optimización de renderizado.',
      tecnologia: 'Angular / TS'
    },
    { 
      id: '02', 
      titulo: 'Cyber Design', 
      desc: 'Sistemas de diseño basados en Tailwind CSS con estética neón y futurista.',
      tecnologia: 'Tailwind / CSS'
    },
    { 
      id: '03', 
      titulo: 'Neural Backend', 
      desc: 'Lógica de servidor robusta, segura y escalable para aplicaciones de alto tráfico.',
      tecnologia: null 
    }
  ];
}