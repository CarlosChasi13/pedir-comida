import { Component, inject, OnInit } from '@angular/core';
import { HeaderSevice } from '../../core/services/header';

@Component({
  selector: 'app-articulo',
  imports: [],
  templateUrl: './articulo.html',
  styleUrl: './articulo.scss',
})
export class Articulo  implements OnInit{
  headerService=inject(HeaderSevice)
  ngOnInit(): void {
      this.headerService.titulo.set('Artículo');
  }
}
