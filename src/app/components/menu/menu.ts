import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  imports: [RouterModule, CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class MenuComponent {
  gameModes = [
    {
      id: 'classic',
      title: 'Modo Clásico',
      description: 'El clásico juego de Simón Dice. Repite la secuencia de colores y sonidos.',
      icon: '🎯',
      available: true,
      route: '/classic'
    },
    {
      id: 'fast',
      title: 'Modo Rápido',
      description: 'Secuencias más rápidas y desafiantes para jugadores experimentados.',
      icon: '⚡',
      available: false,
      route: null
    },
    {
      id: 'infinite',
      title: 'Modo Infinito',
      description: 'Sin límites de nivel. ¿Cuánto puedes llegar?',
      icon: '♾️',
      available: false,
      route: null
    }
  ];
}
