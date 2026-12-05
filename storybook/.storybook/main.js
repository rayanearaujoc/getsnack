import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export default {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/html-vite', options: {} },
  staticDirs: [{ from: '../../assets', to: '/assets' }],
  core: { disableTelemetry: true },
  // Permite ler o CSS real do app, que fica fora da pasta storybook/.
  viteFinal: async (config) => {
    config.server = config.server || {};
    config.server.fs = { ...(config.server.fs || {}), allow: [raiz] };
    return config;
  },
};
