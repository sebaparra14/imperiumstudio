import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  isMenuOpen = false;
  isScrolled = false;
  isHidden = false;
  lastScroll = 0;

  whatsappNumber = '51999999999';
  whatsappMessage = encodeURIComponent('Hola, me gustaría reservar una cita en Imperium Studio');
  whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${this.whatsappMessage}`;

  constructor(private router: Router) { }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(sectionId: string) {
    this.router.navigate(['/']).then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        this.isMenuOpen = false;
      }, 100);
    });
  }
  @HostListener('window:scroll')
  onScroll() {
    const currentScroll = window.scrollY;

    if (currentScroll <= 0) {
      this.isHidden = false;
      this.isScrolled = false;
    } else {
      this.isHidden = true;
      this.isScrolled = true;
    }

    this.lastScroll = currentScroll;
  }
}