
import js from '@eslint/js';
import globals from 'globals';

export default [
    {
        files: ['**/*.js'],

        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser
            }
        },

        rules: {
            ...js.configs.recommended.rules,

            // Formato
            quotes: ['error', 'single'],
            semi: ['error', 'always'],
            // comma-dangle: ['error', 'always-multiline'],

            // Variables
            'no-unused-vars': ['warn', {
                argsIgnorePattern: '^_',
                varsIgnorePattern: '^_'
            }],

            'no-undef': 'error',
            'prefer-const': 'error',

            // Errores potenciales
            'eqeqeq': 'error',
            'curly': 'error',
            'no-unreachable': 'error',
            'no-constant-condition': 'error',

            // Calidad
            'no-var': 'error',
            'no-eval': 'error',
            'no-debugger': 'warn'
        }
    }
];
