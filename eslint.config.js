/**
 * ESLint configuration for ProjectFU Combat Modes
 * Using ESLint 9+ flat config format
 */

export default [
  {
    // Files to lint
    files: ['**/*.js'],

    // Language options
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        // FoundryVTT globals
        game: 'readonly',
        ui: 'readonly',
        canvas: 'readonly',
        CONFIG: 'readonly',
        CONST: 'readonly',
        Hooks: 'readonly',
        foundry: 'readonly',
        Actor: 'readonly',
        ActorSheet: 'readonly',
        ChatMessage: 'readonly',
        Combat: 'readonly',
        CombatTracker: 'readonly',
        Combatant: 'readonly',
        Dialog: 'readonly',
        FormApplication: 'readonly',
        Item: 'readonly',
        ItemSheet: 'readonly',
        Macro: 'readonly',
        Roll: 'readonly',
        RollTable: 'readonly',
        Scene: 'readonly',
        Token: 'readonly',
        User: 'readonly',

        // Browser globals
        console: 'readonly',
        document: 'readonly',
        window: 'readonly',
        HTMLElement: 'readonly',
        Event: 'readonly',
        MouseEvent: 'readonly',
        KeyboardEvent: 'readonly',
        DragEvent: 'readonly',
      },
    },

    // Linting rules
    rules: {
      // Possible errors
      'no-console': 'off', // Console is used for logging in Foundry modules
      'no-debugger': 'warn',
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

      // Best practices
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'warn',
      'prefer-arrow-callback': 'warn',

      // Style
      semi: ['error', 'always'],
      quotes: ['warn', 'single', { avoidEscape: true }],
      indent: ['warn', 2, { SwitchCase: 1 }],
      'comma-dangle': ['warn', 'only-multiline'],
      'no-trailing-spaces': 'warn',
      'eol-last': ['warn', 'always'],
    },
  },

  // Ignore patterns
  {
    ignores: ['node_modules/**', 'dist/**', 'packs/**', '.git/**'],
  },
];
