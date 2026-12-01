import { createRoot } from 'react-dom/client';
import Truncated from './components/Truncated';

const root = document.getElementById('root');
if (!root) throw new Error('Missing demo root element');

createRoot(root).render(
	<>
		This ETH wallet address needs to be truncated:{' '}
		<Truncated style={{ width: 210 }}>
			0x86F03eBCE80128d1C815b7729AeE4ADE12a77e8A
		</Truncated>
	</>,
);
