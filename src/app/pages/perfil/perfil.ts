import { Component, inject, OnInit } from '@angular/core';
import { HeaderSevice } from '../../core/services/header';

@Component({
  selector: 'app-perfil',
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil implements OnInit{
  headerService=inject(HeaderSevice);
  ngOnInit():void{
    this.headerService.titulo.set('Perfil');
  }
}
