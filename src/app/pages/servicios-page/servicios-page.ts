import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { serviceCategories, Service } from '../../src/app/data/services';

@Component({
  selector: 'app-servicios-page',
  imports: [CommonModule, Navbar],
  templateUrl: './servicios-page.html',
  styleUrl: './servicios-page.css'
})
export class ServiciosPageComponent {

  constructor(private router: Router) {}

  whatsappNumber = '51999999999';
  whatsappMessage = encodeURIComponent('Hola, me gustaría reservar una cita en Imperium Studio');
  whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${this.whatsappMessage}`;

  categories = serviceCategories.map(cat => ({ id: cat.id, name: cat.name }));
  selectedCategory = 'corte-caballero';

  get filteredServices(): Service[] {
    const cat = serviceCategories.find(c => c.id === this.selectedCategory);
    return cat ? cat.services : [];
  }

  selectCategory(id: string) {
    this.selectedCategory = id;
  }

  irHome() {
    this.router.navigate(['/']);
  }
}