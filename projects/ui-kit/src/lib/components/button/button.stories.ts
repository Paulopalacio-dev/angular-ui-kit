import type { Meta, StoryObj } from '@storybook/angular';
import { argsToTemplate } from '@storybook/angular';
import { UkButtonComponent } from './button.component';

/**
 * Storybook CSF3 definition for UkButtonComponent.
 * Uses argsToTemplate so controls bind directly to Angular signal inputs.
 */
interface IButtonStoryArgs {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  type: 'button' | 'submit' | 'reset';
  disabled: boolean;
  loading: boolean;
  fullWidth: boolean;
  label: string;
}

const meta: Meta<IButtonStoryArgs> = {
  title: 'Components/Button',
  component: UkButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: 'inline-radio',
      options: ['button', 'submit', 'reset'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    variant: 'primary',
    size: 'md',
    type: 'button',
    disabled: false,
    loading: false,
    fullWidth: false,
    label: 'Publicar alteração',
  },
  render: ({ label, ...args }) => ({
    props: args,
    template: `<uk-button ${argsToTemplate(args)}>${label}</uk-button>`,
  }),
};

export default meta;
type Story = StoryObj<IButtonStoryArgs>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Salvar rascunho',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    label: 'Cancelar',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    label: 'Remover registro',
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    label: 'Processando',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Indisponível',
  },
};

export const SizeScale: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 1rem;">
        <uk-button size="sm">Pequeno</uk-button>
        <uk-button size="md">Médio</uk-button>
        <uk-button size="lg">Grande</uk-button>
      </div>
    `,
  }),
};
