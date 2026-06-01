import { Component, inject, OnInit } from '@angular/core';
import { HeaderSevice } from '../../core/services/header';

@Component({
  selector: 'app-rubro',
  imports: [],
  templateUrl: './rubro.html',
  styleUrl: './rubro.scss',
})
export class Rubro implements OnInit{
  headerService=inject(HeaderSevice);
  ngOnInit():void{
    this.headerService.titulo.set('Rubro');
  }
}
