import config, { esmConfig } from '@iobroker/eslint-config';
import globals from 'globals';

export default [
    ...config,
    ...esmConfig,
    {
        // Keep the existing code style while checking correctness with the ioBroker rules.
        rules: { 'prettier/prettier': 'off', curly: 'off', 'brace-style': 'off' },
    },
    {
        files: ['admin/webcomponents/**/*.js'],
        languageOptions: { globals: globals.browser },
    },
    {
        files: ['test/**/*.{mjs,cjs}'],
        languageOptions: { globals: { ...globals.node, ...globals.mocha, ...globals.browser } },
    },
];
