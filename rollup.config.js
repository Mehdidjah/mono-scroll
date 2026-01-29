import svelte from 'rollup-plugin-svelte';
import bundleSize from 'rollup-plugin-bundle-size';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';
import { readFileSync } from 'fs';
const pkg = JSON.parse(readFileSync('./package.json', 'utf8'));

export default [
	{
		input: 'src/index.js',
		output: [
			{ file: pkg.module, format: 'es' },
			{ file: pkg.main, format: 'umd', name: 'Vlist' }
		],
		plugins: [
			svelte({
				compilerOptions: {
					dev: false
				},
				emitCss: false
			}),
			commonjs(),
			nodeResolve(),
			terser(),
			bundleSize(),
			json()
		]
	}
];
