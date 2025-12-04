import { Routes } from '@angular/router';
import { RegistroVisita } from './registro-visita/registro-visita';
import { ListaVisitas } from './lista-visitas/lista-visitas';

export const routes: Routes = [
  { path: 'registro', component: RegistroVisita },
  { path: 'visitas', component: ListaVisitas },
  { path: '', redirectTo: 'registro', pathMatch: 'full' },
  { path: '**', redirectTo: 'registro' }
];
