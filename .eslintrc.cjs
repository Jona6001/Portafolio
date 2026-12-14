module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  overrides: [
    // Scripts de Node (capturas de vista previa)
    { files: ['scripts/**/*.mjs'], env: { node: true, browser: false } },
  ],
  rules: {
    'react/jsx-no-target-blank': 'off',
    // Proyecto sin TypeScript ni PropTypes: las props se documentan en cada componente.
    'react/prop-types': 'off',
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
