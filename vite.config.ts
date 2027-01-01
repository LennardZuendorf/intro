import { defineConfig } from 'vite-plus';

// One toolchain for the whole workspace: `vp check`, `vp test`, `vp staged`.
export default defineConfig({
  test: { projects: ['apps/*', 'packages/*'] },
  staged: {
    '*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}': 'vp check --fix',
    '*.{json,md,mdx,css,html,yml,yaml}': 'vp fmt --no-error-on-unmatched-pattern'
  },
  fmt: {
    printWidth: 100,
    singleQuote: true,
    jsxSingleQuote: true,
    trailingComma: 'none',
    sortPackageJson: false,
    ignorePatterns: [
      '**/.next',
      '**/.next-prod',
      '**/out',
      '**/build',
      '**/dist',
      '**/public',
      '**/next-env.d.ts',
      'pnpm-lock.yaml',
      '.vite-hooks',
      '*.min.js',
      '*.min.css'
    ]
  },
  lint: {
    plugins: ['oxc', 'typescript', 'unicorn', 'react', 'nextjs', 'jsx-a11y', 'import'],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    categories: { correctness: 'warn' },
    env: { builtin: true, browser: true, node: true },
    settings: { next: { rootDir: 'apps/intro' } },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: [
      '**/.next/**',
      '**/.next-prod/**',
      '**/out/**',
      '**/build/**',
      '**/next-env.d.ts',
      '**/public/**',
      '**/test-results/**',
      '**/playwright-report/**'
    ],
    // Carried over from eslint-config-next; `correctness` covers the rest as warnings.
    rules: {
      'no-array-constructor': 'error',
      'no-unused-expressions': 'error',
      'no-unused-vars': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      'import/no-anonymous-default-export': 'warn',
      'jsx-a11y/alt-text': ['warn', { elements: ['img'], img: ['Image'] }],
      'nextjs/inline-script-id': 'error',
      'nextjs/no-assign-module-variable': 'error',
      'nextjs/no-document-import-in-page': 'error',
      'nextjs/no-duplicate-head': 'error',
      'nextjs/no-head-import-in-document': 'error',
      'nextjs/no-script-component-in-head': 'error',
      'react/display-name': 'error',
      'react/error-boundaries': 'error',
      'react/exhaustive-deps': 'warn',
      'react/globals': 'error',
      'react/immutability': 'error',
      'react/jsx-key': 'error',
      'react/jsx-no-comment-textnodes': 'error',
      'react/jsx-no-duplicate-props': 'error',
      'react/jsx-no-undef': 'error',
      // Off as before the move from ESLint.
      'jsx-a11y/heading-has-content': 'off',
      'jsx-a11y/no-noninteractive-element-interactions': 'off',
      'jsx-a11y/no-noninteractive-tabindex': 'off',
      'react/no-children-prop': 'error',
      'react/no-danger-with-children': 'error',
      'react/no-unescaped-entities': 'error',
      'react/preserve-manual-memoization': 'error',
      'react/purity': 'error',
      'react/react-in-jsx-scope': 'off',
      'react/refs': 'error',
      'react/require-render-return': 'error',
      'react/rules-of-hooks': 'error',
      'react/set-state-in-effect': 'error',
      'react/set-state-in-render': 'error',
      'react/static-components': 'error',
      'react/use-memo': 'error',
      'typescript/ban-ts-comment': 'error',
      'typescript/no-empty-object-type': 'error',
      'typescript/no-explicit-any': 'error',
      'typescript/no-namespace': 'error',
      'typescript/no-require-imports': 'error',
      'typescript/no-unsafe-function-type': 'error',
      'vite-plus/prefer-vite-plus-imports': 'error',
      'vite-plus/vitest-matcher-types': 'error'
    }
  }
});
