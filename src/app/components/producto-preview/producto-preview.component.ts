import { Component, Input } from '@angular/core';

export type TipoProducto = 'camiseta' | 'funda' | 'poster' | 'taza' | 'sticker';

const FOTOS: Record<TipoProducto, string> = {
  camiseta: 'assets/productos/camiseta.jpg',
  funda: 'assets/productos/funda.jpg',
  poster: 'assets/productos/poster.jpg',
  taza: 'assets/productos/taza.jpg',
  sticker: 'assets/productos/sticker.jpg',
};

/* La misma prenda, fotografiada en el mismo ángulo y teñida con las
   luces y sombras originales (BlankMockup). */
const CAMISETAS: Record<string, string> = {
  blanco: 'assets/productos/camiseta-blanco.png',
  gris: 'assets/productos/camiseta-gris.png',
  negro: 'assets/productos/camiseta-negro.png',
};

/* Taza dibujada de frente, sin angulo, en los mismos tres colores. */
const TAZAS: Record<string, string> = {
  blanco: 'assets/productos/taza-blanco.png',
  gris: 'assets/productos/taza-gris.png',
  negro: 'assets/productos/taza-negro.png',
};

const ETIQUETAS: Record<TipoProducto, string> = {
  camiseta: 'Camiseta básica con impresión',
  funda: 'Funda de teléfono con impresión',
  poster: 'Poster impreso sobre pared con graffiti',
  taza: 'Taza cerámica de frente con impresión cuadrada',
  sticker: 'Sticker impreso',
};

@Component({
  selector: 'app-producto-preview',
  standalone: true,
  templateUrl: './producto-preview.component.html',
  styleUrls: ['./producto-preview.component.scss'],
})
export class ProductoPreviewComponent {
  @Input({ required: true }) imagen!: string;
  @Input({ required: true }) producto!: string;
  @Input() color = 'Blanco';

  get claseColor(): string {
    const nombre = (this.color ?? '').toLocaleLowerCase('es');

    if (nombre.includes('negro')) return 'negro';
    if (nombre.includes('gris')) return 'gris';
    return 'blanco';
  }

  get tipo(): TipoProducto {
    const nombre = (this.producto ?? '').toLocaleLowerCase('es');

    if (nombre.includes('camis') || nombre.includes('remer')) return 'camiseta';
    if (nombre.includes('funda') || nombre.includes('celular') || nombre.includes('phone')) {
      return 'funda';
    }
    if (nombre.includes('poster') || nombre.includes('afiche')) return 'poster';
    if (nombre.includes('taza') || nombre.includes('mug')) return 'taza';
    return 'sticker';
  }

  get fotoProducto(): string {
    if (this.tipo === 'camiseta') return CAMISETAS[this.claseColor];
    if (this.tipo === 'taza') return TAZAS[this.claseColor];
    return FOTOS[this.tipo];
  }

  get etiquetaProducto(): string {
    return ETIQUETAS[this.tipo];
  }
}
