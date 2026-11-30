import { Component, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';

import { TemaService } from '../../services/tema.service';

@Component({
  selector: 'app-theme-toggle',
  imports: [IonIcon],
  template: `
    <button
      class="interruptor"
      type="button"
      role="switch"
      [attr.aria-checked]="tema.oscuro()"
      [attr.aria-label]="tema.oscuro() ? 'Usar modo claro' : 'Usar modo oscuro'"
      [attr.title]="tema.oscuro() ? 'Usar modo claro' : 'Usar modo oscuro'"
      (click)="tema.alternar()"
    >
      <ion-icon class="interruptor__sol" name="sunny"></ion-icon>
      <span class="interruptor__pulgar"></span>
      <ion-icon class="interruptor__luna" name="moon"></ion-icon>
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
      }

      .interruptor {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        width: 54px;
        height: 26px;
        padding: 0 5px;
        border: 1px solid var(--bs-line);
        border-radius: 999px;
        background: var(--bs-mist);
        cursor: pointer;
        transition: background 180ms ease, border-color 180ms ease;
      }

      .interruptor:hover {
        border-color: var(--bs-muted);
      }

      .interruptor:focus-visible {
        outline: 2px solid var(--bs-text);
        outline-offset: 2px;
      }

      .interruptor__pulgar {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: var(--bs-invert);
        box-shadow: 0 1px 2px var(--bs-shadow);
        transition: transform 180ms ease;
      }

      .interruptor[aria-checked='true'] .interruptor__pulgar {
        transform: translateX(28px);
      }

      ion-icon {
        position: relative;
        z-index: 1;
        font-size: 12px;
        color: var(--bs-muted);
      }

      .interruptor[aria-checked='false'] .interruptor__sol,
      .interruptor[aria-checked='true'] .interruptor__luna {
        color: var(--bs-ink);
      }
    `,
  ],
})
export class ThemeToggleComponent {
  readonly tema = inject(TemaService);
}
