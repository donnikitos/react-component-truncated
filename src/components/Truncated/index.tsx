import type { HTMLAttributes } from 'react';
import styles from './styles.module.scss';

export type TruncatedProps = Omit<
	HTMLAttributes<HTMLDivElement>,
	'children'
> & {
	children: string;
	trailingChars?: number | 'middle';
};

function Truncated({
	children,
	trailingChars = 4,
	className = '',
	...props
}: TruncatedProps) {
	const count =
		trailingChars === 'middle'
			? Math.floor(children.length / 2)
			: Math.min(
					children.length,
					Math.max(0, Math.trunc(trailingChars) || 0),
				);
	const split = children.length - count;

	return (
		<div {...props} className={`${styles.root} ${className}`}>
			<span>{children.slice(0, split)}</span>
			<span>{children.slice(split)}</span>
		</div>
	);
}

export default Truncated;
