import type { HTMLAttributes } from 'react';
import styles from './styles.module.css';

export type TruncatedProps = Omit<
	HTMLAttributes<HTMLDivElement>,
	'children'
> & {
	children: string | number | (string | number)[];
	trailingChars?: number | 'middle';
};

function Truncated({
	children,
	trailingChars = 4,
	className = '',
	...props
}: TruncatedProps) {
	const text = Array.isArray(children) ? children.join('') : String(children);
	const count =
		trailingChars === 'middle'
			? Math.floor(text.length / 2)
			: Math.min(
					text.length,
					Math.max(0, Math.trunc(trailingChars) || 0),
				);
	const split = text.length - count;

	return (
		<div {...props} className={`${styles.root} ${className}`}>
			<span>{text.slice(0, split)}</span>
			<span>{text.slice(split)}</span>
		</div>
	);
}

export default Truncated;
