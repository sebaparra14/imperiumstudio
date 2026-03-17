import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-servicios',
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios {

  @ViewChild('track') track!: ElementRef;

  constructor(private router: Router) {}

  currentIndex = 0;

  featuredServices = [
    {
      icon: '✂',
      name: 'Corte Caballero',
      desc: 'Corte clásico o fade con acabado profesional y estilo definido.',
      price: 25,
      image: 'https://images.unsplash.com/photo-1663404375589-4e3960d88eb9?w=400'
    },
    {
      icon: '✨',
      name: 'Corte Dama',
      desc: 'Corte personalizado según tu estilo con brushing incluido.',
      price: 35,
      image: 'https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=400'
    },
    {
      icon: '👁',
      name: 'Pestañas y Cejas',
      desc: 'Extensiones y diseño de cejas con técnicas profesionales.',
      price: 49,
      image: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?w=400'
    },
    {
      icon: '💧',
      name: 'Tratamientos Capilares',
      desc: 'Keratina, botox capilar e hidratación profunda para tu cabello.',
      price: 69,
      image: 'https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?w=400'
    },
    {
      icon: '🎨',
      name: 'Colorimetría',
      desc: 'Tintes, mechas y balayage con técnicas profesionales.',
      price: 89,
      image: 'https://images.unsplash.com/photo-1712213396688-c6f2d536671f?w=400'
    },
    {
      icon: '🤍',
      name: 'Tratamientos Faciales',
      desc: 'Limpieza facial, hidratación y tratamientos anti-edad.',
      price: 59,
      image: 'https://images.unsplash.com/photo-1664549761426-6a1cb1032854?w=400'
    }
  ];

  next() {
    const total = this.featuredServices.length;
    this.currentIndex = (this.currentIndex + 1) % total;
    this.scrollTo();
  }

  prev() {
    const total = this.featuredServices.length;
    this.currentIndex = (this.currentIndex - 1 + total) % total;
    this.scrollTo();
  }

  goTo(index: number) {
    this.currentIndex = index;
    this.scrollTo();
  }

  scrollTo() {
    const track = this.track.nativeElement;
    const cardWidth = track.querySelector('.service-card').offsetWidth + 24;
    track.scrollTo({ left: this.currentIndex * cardWidth, behavior: 'smooth' });
  }

  verTodos() {
    this.router.navigate(['/servicios']);
  }
}