import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['coverage/**', 'node_modules/**', 'dist/**', 'build/**'] },
  tseslint.configs.recommended,
  {
    files: ['**/*.{js,ts}'],
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  }
)