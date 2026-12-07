import { Spinner } from 'react-bootstrap';

// Spinner riutilizzabile: visibile anche agli screen reader grazie a role='status'
const Loading = () => {
	return (
		<div className='text-center my-2'>
			<Spinner animation='border' size='sm' role='status'>
				<span className='visually-hidden'>Caricamento...</span>
			</Spinner>
		</div>
	);
};

export default Loading;
