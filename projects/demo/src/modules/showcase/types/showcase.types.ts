import type { ButtonSize, ButtonVariant } from 'ui-kit';

/**
 * UI-only client state contract for the showcase module.
 * Interfaces use the I prefix per frontend-architecture conventions.
 */
export interface IShowcaseUiState {
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  loading: boolean;
  fullWidth: boolean;
  pressCount: number;
}
