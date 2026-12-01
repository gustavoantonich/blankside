import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  IonBadge,
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonModal,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/angular';

import type { Diseno } from '../../models/diseno';
import { FavoritosService } from '../../services/favoritos.service';
import { ProductoPreviewComponent } from '../producto-preview/producto-preview.component';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  templateUrl: './producto-detalle.component.html',
  styleUrls: ['./producto-detalle.component.scss'],
  imports: [
    IonBadge,
    IonButton,
    IonButtons,
    IonChip,
    IonContent,
    IonHeader,
    IonIcon,
    IonModal,
    IonTitle,
    IonToast,
    IonToolbar,
    ProductoPreviewComponent,
  ],
})
export class ProductoDetalleComponent implements OnChanges {
  @Input() diseno: Diseno | null = null;
  @Input() abierto = false;
  @Output() readonly cerrado = new EventEmitter<void>();

  private readonly favoritosService = inject(FavoritosService);
  private readonly favoritos = toSignal(this.favoritosService.favoritos$, {
    initialValue: this.favoritosService.obtenerFavoritos(),
  });

  readonly productos = [
    'Camiseta',
    'Funda de teléfono',
    'Poster',
    'Taza',
    'Sticker',
  ];

  private readonly coloresPorProducto: Record<string, string[]> = {
    Camiseta: ['Blanco', 'Gris', 'Negro'],
    Taza: ['Blanco', 'Gris', 'Negro'],
    'Funda de teléfono': ['Blanco'],
    Poster: ['Blanco'],
    Sticker: ['Blanco'],
  };

  readonly productoActivo = signal('Camiseta');
  readonly colorActivo = signal('Blanco');
  readonly zoom = signal(false);

  toastAbierto = false;
  toastMensaje = '';

  readonly coloresDisponibles = computed(
    () => this.coloresPorProducto[this.productoActivo()] ?? ['Blanco'],
  );

  readonly esFavorito = computed(() => {
    const actual = this.diseno;
    return !!actual && this.favoritos().some((item) => item.id === actual.id);
  });

  readonly precio = computed(() => {
    const valor = this.diseno?.precio ?? 0;
    return new Intl.NumberFormat('es-PY').format(valor);
  });

  ngOnChanges(): void {
    const actual = this.diseno;

    if (actual) {
      this.productoActivo.set(
        this.productos.includes(actual.producto)
          ? actual.producto
          : 'Camiseta',
      );
      this.colorActivo.set(actual.color || 'Blanco');
    }

    this.zoom.set(false);
  }

  seleccionarProducto(producto: string): void {
    this.productoActivo.set(producto);

    if (!this.coloresDisponibles().includes(this.colorActivo())) {
      this.colorActivo.set(this.coloresDisponibles()[0]);
    }
  }

  alternarZoom(): void {
    this.zoom.update((valor) => !valor);
  }

  toggleFavorito(): void {
    const actual = this.diseno;

    if (!actual) {
      return;
    }

    const agregado = this.favoritosService.toggle(actual);
    this.mostrarToast(
      agregado ? 'Diseño agregado a favoritos' : 'Diseño quitado de favoritos',
    );
  }

  agregarAlCarrito(): void {
    this.mostrarToast('Carrito muy pronto · guardalo en favoritos');
  }

  cerrar(): void {
    this.cerrado.emit();
  }

  private mostrarToast(mensaje: string): void {
    this.toastMensaje = mensaje;
    this.toastAbierto = true;
  }
}
