import { Component, Input } from '@angular/core';

export type TipoProducto = 'camiseta' | 'funda' | 'poster' | 'taza' | 'sticker';

/* Fotos de los productos que no tienen variantes de color. */
const FOTOS: Record<Exclude<TipoProducto, 'camiseta' | 'taza'>, string> = {
  funda: 'assets/productos/funda-back.png',
  poster: 'assets/productos/poster.jpg',
  sticker: 'assets/productos/sticker.jpg',
};

/* La misma prenda, fotografiada en el mismo ángulo y teñida con las
   luces y sombras originales (BlankMockup). */
const CAMISETAS: Record<string, string> = {
  blanco: 'assets/productos/camiseta-blanco.png',
  gris: 'assets/productos/camiseta-gris.png',
  negro: 'assets/productos/camiseta-negro.png',
};

/* La misma taza real, fotografiada de frente, en los tres colores. */
const TAZAS: Record<string, string> = {
  blanco: 'assets/productos/taza-blanco.png',
  gris: 'assets/productos/taza-gris.png',
  negro: 'assets/productos/taza-negro.png',
};

const ETIQUETAS: Record<TipoProducto, string> = {
  camiseta: 'Camiseta básica con impresión',
  funda: 'Funda de teléfono vista trasera con impresión',
  poster: 'Poster impreso sobre pared con graffiti',
  taza: 'Taza cerámica de frente con impresión cuadrada',
  sticker: 'Sticker impreso',
};

@Component({
  selector: 'app-producto-preview',
  standalone: true,
  templateUrl: './producto-preview.component.html',
  styleUrls: ['./producto-preview.component.scss'],
  host: { '[class.preview-grande]': 'grande' },
})
export class ProductoPreviewComponent {
  @Input({ required: true }) imagen!: string;
  @Input({ required: true }) producto!: string;
  @Input() color = 'Blanco';
  @Input() grande = false;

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
    const tipo = this.tipo;
    if (tipo === 'camiseta') return CAMISETAS[this.claseColor];
    if (tipo === 'taza') return TAZAS[this.claseColor];
    return FOTOS[tipo];
  }

  get etiquetaProducto(): string {
    return ETIQUETAS[this.tipo];
  }
}
