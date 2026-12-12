import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export default defineConfig(
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    // Regra de dependência: o core só importa arquivos do próprio core.
    files: ['packages/core/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^[^.]',
              message:
                'O core não importa frameworks, bibliotecas nem outras camadas. Use apenas imports relativos.',
            },
          ],
        },
      ],
    },
  },
  // Por último: desliga as regras de estilo que conflitam com o Prettier.
  prettier,
);
