import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { UkButtonComponent } from './button.component';
import type { ButtonSize, ButtonType, ButtonVariant } from './button.types';

/**
 * Host wrapper component used to test projected content (<ng-content>)
 * and signal input/output bindings the same way consumers use <uk-button>.
 */
@Component({
  imports: [UkButtonComponent],
  template: `
    <uk-button
      [variant]="variant()"
      [size]="size()"
      [type]="type()"
      [disabled]="disabled()"
      [loading]="loading()"
      [fullWidth]="fullWidth()"
      [ariaLabel]="ariaLabel()"
      (pressed)="onPressed($event)"
    >
      Confirmar ação
    </uk-button>
  `,
})
class ButtonHostComponent {
  readonly variant = signal<ButtonVariant>('primary');
  readonly size = signal<ButtonSize>('md');
  readonly type = signal<ButtonType>('button');
  readonly disabled = signal(false);
  readonly loading = signal(false);
  readonly fullWidth = signal(false);
  readonly ariaLabel = signal<string | null>(null);
  readonly onPressed = vi.fn();
}

describe('UkButtonComponent', () => {
  const createHost = () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.detectChanges();
    const buttonEl = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    return { fixture, host: fixture.componentInstance, buttonEl };
  };

  it('renders projected content with default primary/md classes and button type', () => {
    const { buttonEl } = createHost();

    expect(buttonEl.textContent?.trim()).toBe('Confirmar ação');
    expect(buttonEl.type).toBe('button');
    expect(buttonEl.classList.contains('uk-btn--primary')).toBe(true);
    expect(buttonEl.classList.contains('uk-btn--md')).toBe(true);
    expect(buttonEl.disabled).toBe(false);
  });

  it('updates variant, size, type, and fullWidth classes reactively', () => {
    const { fixture, host, buttonEl } = createHost();

    host.variant.set('danger');
    host.size.set('lg');
    host.type.set('submit');
    host.fullWidth.set(true);
    fixture.detectChanges();

    expect(buttonEl.classList.contains('uk-btn--danger')).toBe(true);
    expect(buttonEl.classList.contains('uk-btn--lg')).toBe(true);
    expect(buttonEl.classList.contains('uk-btn--full')).toBe(true);
    expect(buttonEl.getAttribute('type')).toBe('submit');
  });

  it('emits pressed when clicked in enabled state', () => {
    const { host, buttonEl } = createHost();

    buttonEl.click();

    expect(host.onPressed).toHaveBeenCalledTimes(1);
  });

  it('blocks pressed emission when disabled', () => {
    const { fixture, host, buttonEl } = createHost();

    host.disabled.set(true);
    fixture.detectChanges();
    buttonEl.click();

    expect(buttonEl.disabled).toBe(true);
    expect(host.onPressed).not.toHaveBeenCalled();
  });

  it('sets aria-busy, renders spinner, and blocks clicks while loading', () => {
    const { fixture, host, buttonEl } = createHost();

    host.loading.set(true);
    fixture.detectChanges();
    buttonEl.click();

    expect(buttonEl.disabled).toBe(true);
    expect(buttonEl.getAttribute('aria-busy')).toBe('true');
    expect(buttonEl.querySelector('.uk-btn__spinner')).not.toBeNull();
    expect(host.onPressed).not.toHaveBeenCalled();
  });
});
