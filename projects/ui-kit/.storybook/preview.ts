// Global Storybook preview configuration for ui-kit stories.
import type { Preview } from '@storybook/angular';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Align Storybook canvas backgrounds with our Swiss Editorial token surfaces.
    backgrounds: {
      options: {
        paper: { name: 'Paper', value: '#F6F4EF' },
        ink: { name: 'Ink', value: '#141413' },
        pure: { name: 'Pure', value: '#FFFFFF' },
      },
    },
    layout: 'centered',
  },
  initialGlobals: {
    backgrounds: { value: 'paper' },
  },
};

export default preview;
