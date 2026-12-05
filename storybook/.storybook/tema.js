import { create } from 'storybook/theming';

// Mesmo tema no menu do Storybook e nas páginas de documentação.
export const tema = create({
  base: 'light',
  brandTitle: 'Getsnack · Design System',
  brandImage: './assets/logo-getsnack.svg',
  brandTarget: '_self',
  colorPrimary: '#1d7153',
  colorSecondary: '#1d7153',
  fontBase: "'Montserrat', sans-serif",
  appBg: '#f5f7f6',
  appContentBg: '#ffffff',
  appBorderColor: '#e2e7e4',
  textColor: '#161a17',
  textMutedColor: '#505d57',
  barSelectedColor: '#1d7153',
});
