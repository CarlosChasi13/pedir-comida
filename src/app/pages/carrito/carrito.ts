import { Component, inject, OnInit } from '@angular/core';
import { HeaderSevice } from '../../core/services/header';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.scss',
})
export class Carrito implements OnInit{
  headerService=inject(HeaderSevice);
  ngOnInit(): void {
      this.headerService.titulo.set('Carrito')
  }
}
