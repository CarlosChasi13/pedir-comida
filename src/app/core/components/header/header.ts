import { Component, effect, inject, signal } from '@angular/core';
import { HeaderSevice } from '../../services/header';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [NgClass],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  headerService=inject(HeaderSevice);
  claseAplicada=signal('');
  tituloMostrado=signal('');

  esconderTitulo=effect(()=>{
    if(this.headerService.titulo()){
      this.claseAplicada.set('fade-out');
    }
  }, {allowSignalWrites:true});

  mostrarTituloNuevo(e:AnimationEvent){
    
    console.log(e);
    if(e.animationName.includes('fade-out')){
      console.log("Mostrar")
      this.tituloMostrado.set(this.headerService.titulo());
      this.claseAplicada.set('fade-in')
      setTimeout(()=>this.claseAplicada.set(''),450);
    }
  }

}
