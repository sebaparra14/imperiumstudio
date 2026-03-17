import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ubicacion',
  imports: [CommonModule],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css'
})
export class Ubicacion {
  mapsUrl = 'https://maps.google.com/?q=-11.494306,-77.205722';
}