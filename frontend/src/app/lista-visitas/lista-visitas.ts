import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Visita {
  _id?: string;
  nombre: string;
  motivo: string;
  fecha?: string;
}

@Component({
  selector: 'app-lista-visitas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-visitas.html',
  styleUrl: './lista-visitas.css',
})
export class ListaVisitas implements OnInit {
  visitas: Visita[] = [];
  cargando = false;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarVisitas();
  }

  cargarVisitas() {
    this.cargando = true;
    this.error = '';

    this.http.get<any>('http://localhost:3000/visitas').subscribe({
      next: (res) => {
        this.visitas = res.data || res || [];
        this.cargando = false;
      },
      error: () => {
        this.error = 'Error al cargar las visitas';
        this.cargando = false;
      },
    });
  }
}
