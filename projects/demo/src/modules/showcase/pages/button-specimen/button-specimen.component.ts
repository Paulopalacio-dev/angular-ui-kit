import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UkButtonComponent } from 'ui-kit';
import type { ButtonSize, ButtonVariant } from 'ui-kit';
import { ShowcaseUiStore } from '../../stores/showcase.store';

/**
 * Page component for the interactive Button specimen.
 * Lives in its own page directory with co-located styles and zero inline styling.
 */
@Component({
  selector: 'demo-button-specimen-page',
  imports: [UkButtonComponent],
  templateUrl: './button-specimen.component.html',
  styleUrl: './button-specimen.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonSpecimenPageComponent {
  protected readonly store = inject(ShowcaseUiStore);

  protected readonly variants: readonly ButtonVariant[] = [
    'primary',
    'secondary',
    'ghost',
    'danger',
  ];

  protected readonly sizes: readonly ButtonSize[] = ['sm', 'md', 'lg'];
}
