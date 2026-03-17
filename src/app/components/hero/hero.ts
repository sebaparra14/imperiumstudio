import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {
  whatsappNumber = '51999999999';
  whatsappMessage = encodeURIComponent('Hola, me gustaría reservar una cita en Imperium Studio');
  whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${this.whatsappMessage}`;

  scrollToServicios() {
    const element = document.getElementById('servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}