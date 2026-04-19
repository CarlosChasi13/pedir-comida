import { Routes } from '@angular/router';
import { Carrito } from './pages/carrito/carrito';
import { Articulo } from './pages/articulo/articulo';
import { Buscar } from './pages/buscar/buscar';
import { Perfil } from './pages/perfil/perfil';
import { Rubro } from './pages/rubro/rubro';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"carrito",
        component:Carrito
    },
    {
        path:"articulo",
        component:Articulo
    },
    {
        path:"buscar",
        component:Buscar
    },
    {
        path:"perfil",
        component:Perfil
    },
    {
        path:"rubro",
        component:Rubro
    }
];
