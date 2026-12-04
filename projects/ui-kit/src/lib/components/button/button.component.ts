import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { ButtonSize, ButtonType, ButtonVariant } from './button.types';

/**
 * Tactile action button for ui-kit.
 * Uses OnPush + Angular Signals for minimal change-detection overhead and predictable state.
 */
@Component({
  selector: 'uk-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UkButtonComponent {
  /** Visual hierarchy variant aligned with the Swiss Editorial token system. */
  readonly variant = input<ButtonVariant>('primary');

  /** Vertical rhythm and typography scale. */
  readonly size = input<ButtonSize>('md');

  /** Native button type defaults to "button" to prevent accidental form submissions. */
  readonly type = input<ButtonType>('button');

  /** Disables interaction and applies muted styling. */
  readonly disabled = input<boolean>(false);

  /** Shows an inline spinner, marks aria-busy, and blocks duplicate clicks. */
  readonly loading = input<boolean>(false);

  /** Expands button to 100% of its parent container width. */
  readonly fullWidth = input<boolean>(false);

  /** Optional accessible label for icon-only or terse buttons. */
  readonly ariaLabel = input<string | null>(null);

  /**
   * Custom output named "pressed" instead of "click" so it never collides with
   * the native DOM click event or emits when disabled/loading.
   */
  readonly pressed = output<MouseEvent>();

  /** Single derived guard combining disabled and loading states. */
  readonly isDisabled = computed(() => this.disabled() || this.loading());

  /** Computed CSS class list kept in one place so the template stays declarative. */
  readonly buttonClasses = computed(() => {
    const classes = ['uk-btn', `uk-btn--${this.variant()}`, `uk-btn--${this.size()}`];
    if (this.loading()) {
      classes.push('uk-btn--loading');
    }
    if (this.fullWidth()) {
      classes.push('uk-btn--full');
    }
    return classes.join(' ');
  });

  protected handleClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.pressed.emit(event);
  }
}
