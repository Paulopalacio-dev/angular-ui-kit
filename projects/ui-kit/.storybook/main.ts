// Storybook main configuration scoped strictly to the ui-kit library.
import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  // Co-located stories live alongside each component inside projects/ui-kit/src.
  stories: ['../src/**/*.stories.@(ts|mdx)'],
  // Docs for autodocs tables + a11y for real-time accessibility auditing.
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
};

export default config;
