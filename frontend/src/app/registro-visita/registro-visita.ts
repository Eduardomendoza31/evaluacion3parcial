import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-registro-visita',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-visita.html',
  styleUrl: './registro-visita.css',
})
export class RegistroVisita {
  nombre: string = '';
  motivo: string = '';
  mensaje: string = '';

  constructor(private http: HttpClient) {}

  registrarVisita() {
    if (!this.nombre || !this.motivo) {
      this.mensaje = 'Todos los campos son obligatorios';
      return;
    }

    const body = {
      nombre: this.nombre,
      motivo: this.motivo
    };

    this.http.post('http://localhost:3000/visitas', body).subscribe({
      next: () => {
        this.mensaje = 'Visita registrada con éxito ✔';
        this.nombre = '';
        this.motivo = '';
        setTimeout(() => this.mensaje = '', 2000);
      },
      error: () => {
        this.mensaje = 'Error al registrar la visita ❌';
      }
    });
  }
}
