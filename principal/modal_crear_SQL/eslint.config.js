import js from '@eslint/js';

export default [
	{
		files: ['**/*.js'],

		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
		},

		plugins: {
			js,
		},

		rules: {
			...js.configs.recommended.rules,

			// Variables
			'no-unused-vars': 'warn',

			// Errores potenciales
			'no-undef': 'error',
			'no-unreachable': 'error',

			// Buenas prácticas
			eqeqeq: 'error',
			curly: 'error',
		},
	},
];
