// Mesmo CSS e mesma ordem do design-system/index.html: o Storybook usa o código real do app.
import '../../css/app.css';
import '../../css/features.css';
import '../../css/tokens.css';
import '../../css/components.css';
import '../../design-system/ds.css';
import { tema } from './tema.js';

export default {
  parameters: {
    layout: 'padded',
    docs: { theme: tema },
    options: {
      storySort: {
        order: ['Introdução', 'Fundamentos', 'Navegação', 'Ações', 'Formulário', 'Dados', 'Feedback', 'Relatórios', 'Estoque', 'Celular'],
      },
    },
  },
};
