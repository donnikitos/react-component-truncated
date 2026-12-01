import assert from 'node:assert/strict';
import { createRequire, registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Node renders the component; the bundler check below verifies CSS delivery.
const hooks = registerHooks({
	load(url, context, nextLoad) {
		if (url.endsWith('.css')) {
			return { format: 'module', source: '', shortCircuit: true };
		}
		return nextLoad(url, context);
	},
});

const require = createRequire(import.meta.url);
const { default: Truncated } = await import('react-component-truncated');
const CommonJSTruncated = require('react-component-truncated').default;
hooks.deregister();

test('ESM and CommonJS preserve truncation and forwarded attributes', () => {
	for (const Component of [Truncated, CommonJSTruncated]) {
		for (const [children, trailingChars, expected] of [
			['abcdefghij', undefined, ['abcdef', 'ghij']],
			['abcde', 'middle', ['abc', 'de']],
			['abcde', 0, ['abcde', '']],
			['abcde', 'end', ['abcde', '']],
			[12345, 'end', ['12345', '']],
			[['ab', 123], 'end', ['ab123', '']],
			['', 'end', ['', '']],
			['abcde', -2, ['abcde', '']],
			['abcde', 2.9, ['abc', 'de']],
			['abcde', 99, ['', 'abcde']],
			['abcde', NaN, ['abcde', '']],
			['abcde', Infinity, ['', 'abcde']],
			['', 4, ['', '']],
			[123456789, undefined, ['12345', '6789']],
			[0, undefined, ['', '0']],
			[-123.45, 2, ['-123.', '45']],
			[12345, 'middle', ['123', '45']],
			[['invoice-', 2026, '-', '004281'], 6, ['invoice-2026-', '004281']],
			[['ab', 123], 'middle', ['ab1', '23']],
			[[0, 'abc', 0], 0, ['0abc0', '']],
			[[], undefined, ['', '']],
		]) {
			const html = renderToStaticMarkup(
				createElement(Component, {
					children,
					trailingChars,
					className: 'custom',
					title: 'Full text',
				}),
			);
			assert.ok(
				html.includes(
					`<span>${expected[0]}</span><span>${expected[1]}</span>`,
				),
			);
			assert.match(html, /class="[^"]+ custom"/);
			assert.match(html, /title="Full text"/);
		}
	}
});

test('as selects the outer element and forwards its attributes', () => {
	for (const Component of [Truncated, CommonJSTruncated]) {
		for (const [as, props, attribute] of [
			[undefined, { id: 'value' }, 'id="value"'],
			['span', { title: 'value' }, 'title="value"'],
			['a', { href: '/report.pdf' }, 'href="/report.pdf"'],
			['button', { type: 'button', disabled: true }, 'disabled=""'],
		]) {
			const html = renderToStaticMarkup(
				createElement(Component, {
					as,
					...props,
					children: 'report.pdf',
					className: 'custom',
				}),
			);
			const tag = as ?? 'div';
			assert.ok(html.startsWith(`<${tag} `));
			assert.ok(html.endsWith(`</${tag}>`));
			assert.ok(html.includes(attribute));
			assert.match(html, /class="[^"]+ custom"/);
			assert.ok(html.includes('<span>report</span><span>.pdf</span>'));
			assert.doesNotMatch(html, / as=/);
		}
	}
});

test('exported stylesheet contains truncation rules', () => {
	const css = readFileSync(
		require.resolve('react-component-truncated/style.css'),
		'utf8',
	);
	assert.match(css, /text-overflow:\s*ellipsis/);
	assert.match(css, /flex-shrink:\s*0/);
});

test('Vite includes styles when consuming either bundle without a CSS import', async () => {
	for (const extension of ['js', 'cjs']) {
		const entry = new URL(`../dist/index.${extension}`, import.meta.url)
			.pathname;
		const result = await build({
			configFile: false,
			logLevel: 'silent',
			plugins: [
				{
					name: 'consumer-fixture',
					resolveId: (id) =>
						id === 'consumer-fixture' ? '\0consumer-fixture' : null,
					load: (id) =>
						id === '\0consumer-fixture'
							? `import Truncated from ${JSON.stringify(entry)}; console.log(Truncated);`
							: null,
				},
			],
			build: {
				write: false,
				commonjsOptions: { include: [/dist/, /node_modules/] },
				rollupOptions: { input: 'consumer-fixture' },
			},
		});
		const css = result.output.filter(
			(file) => file.type === 'asset' && file.fileName.endsWith('.css'),
		);
		assert.ok(css.length > 0, `${extension} bundle must include CSS`);
		assert.match(
			css.map((file) => file.source).join('\n'),
			/text-overflow:\s*ellipsis/,
		);
	}
});
