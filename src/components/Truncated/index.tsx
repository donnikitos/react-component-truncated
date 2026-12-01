import { createElement, type ComponentPropsWithoutRef } from 'react';
import styles from './styles.module.css';

export type TruncatedElement =
	| 'div'
	| 'span'
	| 'p'
	| 'a'
	| 'button'
	| 'label'
	| 'strong'
	| 'em'
	| 'small'
	| 'code'
	| 'pre'
	| 's'
	| 'b'
	| 'i'
	| 'u'
	| 'mark'
	| 'h1'
	| 'h2'
	| 'h3'
	| 'h4'
	| 'h5'
	| 'h6'
	| 'li'
	| 'td'
	| 'th'
	| 'dt'
	| 'dd'
	| 'figcaption'
	| 'summary';

export type TruncatedProps<T extends TruncatedElement = 'div'> = Omit<
	ComponentPropsWithoutRef<NoInfer<T>>,
	'children' | 'as'
> & {
	as?: T;
	children: string | number | (string | number)[];
	trailingChars?: number | 'middle' | 'end';
};

function Truncated<T extends TruncatedElement = 'div'>({
	as,
	children,
	trailingChars = 4,
	className = '',
	...props
}: TruncatedProps<T>) {
	const text = Array.isArray(children) ? children.join('') : String(children);
	const count =
		trailingChars === 'middle'
			? Math.floor(text.length / 2)
			: Math.min(
					text.length,
					Math.max(
						0,
						Math.trunc(
							trailingChars === 'end' ? 0 : trailingChars,
						) || 0,
					),
				);
	const split = text.length - count;

	return createElement(
		as ?? 'div',
		{ ...props, className: `${styles.root} ${className}` },
		<span>{text.slice(0, split)}</span>,
		<span>{text.slice(split)}</span>,
	);
}

export default Truncated;
