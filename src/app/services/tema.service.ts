import { Injectable, signal } from '@angular/core';

const CLAVE_TEMA = 'blankside-tema';

@Injectable({
  providedIn: 'root',
})
export class TemaService {
  readonly oscuro = signal(false);

  constructor() {
    const guardado =
      typeof localStorage !== 'undefined'
        ? localStorage.getItem(CLAVE_TEMA)
        : null;

    // El modo normal es siempre claro; el oscuro solo se restaura si se eligió.
    this.oscuro.set(guardado === 'oscuro');
    this.aplicar();
  }

  alternar(): void {
    this.oscuro.update((valor) => !valor);
    this.aplicar();
  }

  private aplicar(): void {
    const modo = this.oscuro() ? 'oscuro' : 'claro';
    document.documentElement.classList.toggle(
      'ion-palette-dark',
      this.oscuro(),
    );
    document.documentElement.setAttribute('data-tema', modo);

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(CLAVE_TEMA, modo);
    }
  }
}
