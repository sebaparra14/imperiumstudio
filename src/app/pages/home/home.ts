import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../../components/hero/hero';
import { Servicios } from '../../components/servicios/servicios';
import { Ubicacion } from '../../components/ubicacion/ubicacion';
import { Nosotros } from '../../components/nosotros/nosotros';

@Component({
  selector: 'app-home',
  imports: [Navbar, Hero, Servicios,Ubicacion,Nosotros],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}