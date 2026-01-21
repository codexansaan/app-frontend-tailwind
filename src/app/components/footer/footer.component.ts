import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
 perfil = {
    nombre: 'Andres Sain Anacona Chavarro',
    rango: 'Junior Developer',
    id: '88-X9-LQ',
    status: 'ACTIVE',
    imagen: null
  };
}