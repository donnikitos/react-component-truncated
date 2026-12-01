# React Component - `<Truncated />`

[![npm](https://img.shields.io/npm/dt/react-component-truncated?style=for-the-badge)](https://www.npmjs.com/package/react-component-truncated)
![npm bundle size](https://img.shields.io/bundlephobia/minzip/react-component-truncated?style=for-the-badge)
[![GitHub issues](https://img.shields.io/github/issues/donnikitos/react-component-truncated?style=for-the-badge)](https://github.com/donnikitos/react-component-truncated/issues)

Truncate long text with an ellipsis while keeping its ending visible.
Select and copy the full value, including the text you cannot see.

## Why use it?

The ending often contains the detail you need to recognize a value:

- **Filenames:** keep file endings like `.pdf`, `.jpeg`, or `.tar.gz` visible
- **IBANs, account, card numbers:** recognize an account by its last digits
- **Long numbers and IDs:** distinguish values with similar beginnings
- **Crypto addresses and hashes:** check both ends without using the full width

## Install

```bash
# via npm
npm install react-component-truncated

# via yarn
yarn add react-component-truncated

# via bun
bun add react-component-truncated
```

Requires React 18 or 19 and a CSS-aware bundler such as Vite.
Styles load automatically when you import the component; no separate CSS import
is needed.
ESM, CommonJS, and TypeScript declarations are included.

## Usage

Pass a string, number, or array of strings and numbers as children and constrain
the width. By default, the last four
characters stay visible.

```tsx
import Truncated from 'react-component-truncated';

function App() {
	return (
		<Truncated style={{ width: 210 }}>
			0x86F03eBCE80128d1C815b7729AeE4ADE12a77e8A
		</Truncated>
	);
}
```

Illustrative display (the exact cutoff depends on font and available width):

```text
0x86F03eBCE801…7e8A
```

## Props

| Prop                     | Type                                       | Default  | Description                                                                                                                   |
| ------------------------ | ------------------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `children`               | `string \| number \| (string \| number)[]` | Required | The value to display and copy. Arrays join without added separators.                                                          |
| `trailingChars`          | `number \| 'middle' \| 'end'`              | `4`      | Number of ending characters to keep visible. Use `'middle'` to preserve the second half, or `0` / `'end'` for end truncation. |
| `as`                     | HTML tag name                              | `'div'`  | Outer element to render, such as `'span'`, `'a'`, or `'button'`.                                                              |
| `className`              | `string`                                   | `''`     | Additional class on the outer element.                                                                                        |
| `style`                  | `React.CSSProperties`                      | —        | Inline styles, such as a width constraint.                                                                                    |
| Other element attributes | Inferred from `as`                         | —        | Forwarded to the outer element, including `title`, `id`, `aria-*`, and event handlers.                                        |

You can import the props type:

```ts
import type { TruncatedProps } from 'react-component-truncated';

type LinkProps = TruncatedProps<'a'>;
```

## Examples

These examples assume you have imported `Truncated` as shown above.
The previews illustrate the visible text, not exact pixel measurements. Copying
the component's full text gives you the original value without the ellipsis.

### Choose the HTML element

Use `as` to change the outer element. TypeScript checks attributes against that
element, so `href` works with `as="a"` and button events use a button target.

```tsx
<Truncated as="span" style={{ width: 120 }}>
	{123456789012345}
</Truncated>

<Truncated as="a" href="/files/report.pdf" style={{ width: 180 }}>
	annual-financial-report.pdf
</Truncated>
```

```text
Span: 123456…2345
Link: annual-financial….pdf
```

The component renders two spans inside the chosen element. The `as` type allows:

`div`, `span`, `p`, `a`, `button`, `label`, `strong`, `em`, `small`, `code`,
`pre`, `s`, `b`, `i`, `u`, `mark`, `h1`–`h6`, `li`, `td`, `th`, `dt`, `dd`,
`figcaption`, and `summary`.

TypeScript rejects other tags, including void elements (`input`, `img`, etc.)
and elements with incompatible content rules (`select`, `table`, `ul`,
`textarea`, `script`, and `style`). Custom React components are not supported.
You can import the allowed tag union as `TruncatedElement`.

### Filenames

Choose the suffix length, including the dot. Use `4` for `.pdf` or `7` for
`.tar.gz`; the component does not detect file extensions.

```tsx
<Truncated trailingChars={4} style={{ maxWidth: 180 }}>
	quarterly-financial-report-final-revised.pdf
</Truncated>

<Truncated trailingChars={7} style={{ maxWidth: 180 }}>
	project-backup-2026-12-01.tar.gz
</Truncated>
```

```text
quarterly-financial….pdf
project-backup….tar.gz
```

### IBANs and account numbers

Keep the final four digits visible and use `title` for a native hover tooltip.

```tsx
const iban = 'DE89370400440532013000';

<Truncated trailingChars={4} title={iban} style={{ width: 160 }}>
	{iban}
</Truncated>;
```

```text
DE8937040044…3000
```

`trailingChars` counts spaces too. For a formatted IBAN, include any spaces in
the suffix length.

### Long numbers and IDs

Pass identifiers as strings to keep leading zeros and avoid JavaScript number
precision loss.

```tsx
<Truncated trailingChars={6} style={{ width: 150 }}>
	{'000123456789012345678901234567890'}
</Truncated>
```

```text
000123456…567890
```

For an existing numeric value, pass it directly as children:

```tsx
<Truncated style={{ width: 100 }}>{123456789012}</Truncated>
```

```text
12345…9012
```

### Combine text and numbers

Array items join into one string without added separators before truncation.
Include any spaces or punctuation you need in the array.

```tsx
<Truncated trailingChars={6} style={{ width: 140 }}>
	{['invoice-', 2026, '-', '004281']}
</Truncated>
```

```text
invoice-…004281
```

### Preserve the second half

```tsx
<Truncated trailingChars="middle" style={{ width: 200 }}>
	customer-europe-invoice-2026-004281
</Truncated>
```

```text
cust…voice-2026-004281
```

`'middle'` preserves the last `Math.floor(text.length / 2)` characters. It does
not guarantee equal visible widths on either side of the ellipsis.

### Ordinary end truncation

Use `trailingChars="end"` or `trailingChars={0}` for the same behavior:
no preserved suffix, with an ellipsis at the end when space is limited.

```tsx
<Truncated trailingChars="end" style={{ width: 200 }}>
	A long description that only needs its beginning visible
</Truncated>
```

```text
A long description that…
```

### Responsive width and custom styling

Use the available width inside a constrained container. In flex or grid layouts,
give the containing item `min-width: 0` so it can shrink.

```tsx
<div style={{ width: '100%', maxWidth: 320, minWidth: 0 }}>
	<Truncated
		className="file-name"
		style={{ width: '100%', fontFamily: 'monospace' }}
		title="annual-report-finance-approved.pdf"
	>
		annual-report-finance-approved.pdf
	</Truncated>
</div>
```

```text
Wider:    annual-report-finance-approved.pdf
Narrower: annual-report….pdf
```

## Behavior and limits

- Text only truncates when it exceeds the available width. Use `width`,
  `maxWidth`, or a constrained parent.
- The ending does not shrink. It can overflow a container narrower than itself;
  reduce `trailingChars` if you need to fit a smaller space.
- Negative counts become `0`, fractions round down, and counts longer than the
  string preserve the entire value. `NaN` becomes `0`.
- Children accept strings, numbers, and flat arrays of strings and numbers.
  React elements and nested arrays are not supported. Numbers use JavaScript's
  string conversion without locale formatting.
- Counts use JavaScript string length (UTF-16 code units). An emoji or combined
  character can span multiple units.

## Upgrading to v2

Version **2.0.0** requires React 18 or 19 and a CSS-aware bundler such as Vite.
React 16/17 and the UMD bundle are no longer supported.

Import from `react-component-truncated` instead of referencing
`dist/index.umd.js`.
Both ESM and CommonJS bundles include their stylesheet dependency, so you do not need a separate CSS import. Direct Node.js execution requires CSS handling.

## License

[MIT](LICENSE) Copyright (c) 2021 Nikita 'donnikitos' Nitichevski.
