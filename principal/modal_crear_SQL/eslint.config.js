
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';

export default [
	{
		files: ['src/*.js'],

		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			globals: {
				...globals.browser,
			},
		},

		plugins: {
			'@stylistic': stylistic,
		},

		rules: {
			// Comillas simples para cadenas normales
			'@stylistic/quotes': [
				'error',
				'single',
				{
					avoidEscape: true,
					allowTemplateLiterals: 'always',
				},
			],

			'@stylistic/no-useless-template-literals': 'off',

			// Punto y coma obligatorio
			'@stylistic/semi': ['error', 'always'],

			// Comas finales en estructuras multilínea
			'@stylistic/comma-dangle': ['error', 'always-multiline'],
		},
	},
];
