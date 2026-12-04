// Type aliases (unions) stay unprefixed; interfaces use the I prefix per architecture conventions.

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonType = 'button' | 'submit' | 'reset';

/** Configuration contract useful for data-driven button groups or demo presets. */
export interface IButtonConfig {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
}
