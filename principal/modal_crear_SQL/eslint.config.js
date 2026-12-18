import js from '@eslint/js';
import globals from 'globals';

export default [
	{
		files: ['**/*.js'],

		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			globals: {
				...globals.browser,
			},
		},

		rules: {
			...js.configs.recommended.rules,

			// Estilo
			quotes: ['error', 'single'],
			indent: ['error', 2],
			semi: ['error', 'always'],

			// Variables
			'no-unused-vars': 'warn',
			'no-undef': 'error',

			// Buenas prácticas
			eqeqeq: 'error',
			curly: 'error',
		},
	},
];
