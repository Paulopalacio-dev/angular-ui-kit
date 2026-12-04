import { Injectable, computed, signal } from '@angular/core';
import type { ButtonSize, ButtonVariant } from 'ui-kit';
import type { IShowcaseUiState } from '../types/showcase.types';

const INITIAL_STATE: IShowcaseUiState = {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false,
  pressCount: 0,
};

/**
 * Single UI-state store unit for the showcase feature module.
 * Holds only ephemeral client UI state (never server entities) and exposes a reset().
 */
@Injectable({ providedIn: 'root' })
export class ShowcaseUiStore {
  private readonly state = signal<IShowcaseUiState>({ ...INITIAL_STATE });

  // Fine-grained selectors so views subscribe only to the slices they render.
  readonly variant = computed(() => this.state().variant);
  readonly size = computed(() => this.state().size);
  readonly disabled = computed(() => this.state().disabled);
  readonly loading = computed(() => this.state().loading);
  readonly fullWidth = computed(() => this.state().fullWidth);
  readonly pressCount = computed(() => this.state().pressCount);

  setVariant(variant: ButtonVariant): void {
    this.state.update((current) => ({ ...current, variant }));
  }

  setSize(size: ButtonSize): void {
    this.state.update((current) => ({ ...current, size }));
  }

  toggleDisabled(): void {
    this.state.update((current) => ({ ...current, disabled: !current.disabled }));
  }

  toggleLoading(): void {
    this.state.update((current) => ({ ...current, loading: !current.loading }));
  }

  toggleFullWidth(): void {
    this.state.update((current) => ({ ...current, fullWidth: !current.fullWidth }));
  }

  recordPress(): void {
    this.state.update((current) => ({ ...current, pressCount: current.pressCount + 1 }));
  }

  reset(): void {
    this.state.set({ ...INITIAL_STATE });
  }
}
