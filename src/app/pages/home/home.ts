import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { HeaderSevice } from '../../core/services/header';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit,OnDestroy{

  headerService=inject(HeaderSevice)
  
  ngOnInit(): void {
    this.headerService.titulo.set('Home');
    this.headerService.extendido.set(true);
  }

  ngOnDestroy():void{
    this.headerService.extendido.set(false);
  }
}
