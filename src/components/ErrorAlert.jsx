import { Alert } from 'react-bootstrap';

// Si chiama ErrorAlert e non Error: un componente "Error"
// oscurerebbe il costruttore globale usato in throw new Error().
const ErrorAlert = ({ message }) => {
	return (
		<Alert variant='danger' className='small'>
			<strong>Errore:</strong> {message}
			{message.includes('401') && (
				<div className='mt-1'>
					Controlla che il tuo token sia in VITE_API_TOKEN nel file .env.
				</div>
			)}
		</Alert>
	);
};

export default ErrorAlert;
