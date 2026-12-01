import Truncated, { type TruncatedProps } from '../src/components/Truncated';
import type { TruncatedElement } from '../src/components/Truncated';

<Truncated>{123456789}</Truncated>;
<Truncated trailingChars="end">report.pdf</Truncated>;
<Truncated trailingChars={0}>report.pdf</Truncated>;
<Truncated as="span">{['invoice-', 2026]}</Truncated>;
<Truncated as="a" href="/report.pdf">
	report.pdf
</Truncated>;
<Truncated
	as="button"
	type="button"
	onClick={(event) => {
		event.currentTarget.disabled = true;
	}}
>
	report.pdf
</Truncated>;

const link: TruncatedProps<'a'> = {
	as: 'a',
	href: '/report.pdf',
	children: 'report.pdf',
};
<Truncated {...link} />;

// @ts-expect-error The default div does not accept href.
<Truncated href="/report.pdf">report.pdf</Truncated>;
// @ts-expect-error A span does not accept href.
<Truncated as="span" href="/report.pdf">
	report.pdf
</Truncated>;
// @ts-expect-error Only HTML tag names are supported.
<Truncated as="not-an-element">report.pdf</Truncated>;

// @ts-expect-error Void elements cannot contain the inner spans.
<Truncated as="input">report.pdf</Truncated>;
// @ts-expect-error Select elements cannot contain the inner spans.
<Truncated as="select">report.pdf</Truncated>;
// @ts-expect-error Disallowed tags also fail when using the exported props type.
type ImageProps = TruncatedProps<'img'>;

type AssertNever<T extends never> = T;
type ExcludedElements = AssertNever<
	Extract<
		TruncatedElement,
		| 'area'
		| 'base'
		| 'br'
		| 'col'
		| 'embed'
		| 'hr'
		| 'img'
		| 'input'
		| 'link'
		| 'meta'
		| 'param'
		| 'source'
		| 'track'
		| 'wbr'
		| 'select'
		| 'table'
		| 'ul'
		| 'textarea'
		| 'script'
		| 'style'
	>
>;

<Truncated as="h2">report.pdf</Truncated>;
<Truncated as="td" colSpan={2}>
	report.pdf
</Truncated>;
