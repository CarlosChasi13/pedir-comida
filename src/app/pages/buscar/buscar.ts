import { Component, inject, OnInit } from '@angular/core';
import { HeaderSevice } from '../../core/services/header';

@Component({
  selector: 'app-buscar',
  imports: [],
  templateUrl: './buscar.html',
  styleUrl: './buscar.scss',
})
export class Buscar implements OnInit{
  headerService=inject(HeaderSevice);
  ngOnInit(): void {
      this.headerService.titulo.set('Buscar');
  }
}
