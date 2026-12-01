# React Component - `<Truncated />`

![npm](https://img.shields.io/npm/dt/react-component-truncated?style=for-the-badge)
![npm bundle size](https://img.shields.io/bundlephobia/minzip/react-component-truncated?style=for-the-badge)
![GitHub issues](https://img.shields.io/github/issues/donnikitos/react-component-truncated?style=for-the-badge)
</br>
</br>

![node-current](https://img.shields.io/node/v/react-component-truncated?color=green&style=for-the-badge)
![GitHub package.json dependency version (dev dep on branch)](https://img.shields.io/github/package-json/dependency-version/donnikitos/react-component-truncated/dev/typescript/master?color=blue&style=for-the-badge)

A stylistic component to crop long texts, but still show the beginning and the end.
Pretty useful to display crypto tokens or crypto addresses and hashes.

Install with [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/):

```bash
# via npm
npm install react-component-truncated

# via yarn
yarn add react-component-truncated
```

Requires React 18 or 19 and a CSS-aware bundler such as Vite.
Styles load automatically when you import the component; no separate CSS import
is needed. ESM, CommonJS, and TypeScript declarations are included.

### Upgrading from 1.x

React 16/17 and the UMD bundle are no longer supported. Use the package import
instead of referencing `dist/index.umd.js` and build with a CSS-aware bundler.

## Usage

Use just as a normal HTML element, with the to be truncated contents between the tags.
Accepts all props and attributes of a normal HTMLDivElement.

Use `trailingChars` (default: `4`) to choose how many ending characters stay
visible. The beginning truncates with an ellipsis when space is limited.
Set it to `'middle'` to preserve the second half of the text (rounded down
for odd lengths).
Set it to `0` for ordinary end truncation. Negative values become `0`,
fractions are rounded down, and values longer than the text preserve all of it.
The preserved ending can overflow a container narrower than itself.

### Example

```typescript
import Truncated from 'react-component-truncated';

// use in Component
function App() {
	return (
		<>
			This ETH wallet address needs to be truncated:{' '}
			<Truncated trailingChars={6} style={{ width: 210 }}>
				0x86F03eBCE80128d1C815b7729AeE4ADE12a77e8A
			</Truncated>
		</>
	);
}
```

## Development

Use Node.js 26 (`nvm use`) and Bun 1.4.2.

```bash
bun install --frozen-lockfile
bun run start         # demo
bun run typecheck
bun run test          # build and package regression checks
bun run format:check
```

`bun run build` emits JavaScript, declarations, and `dist/style.css`.

## License

[MIT](LICENSE) Copyright (c) 2021 Nikita 'donnikitos' Nitichevski.
