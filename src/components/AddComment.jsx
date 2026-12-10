import { useState } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import { COMMENTS_URL, authHeaders } from '../config';
import ErrorAlert from './ErrorAlert';

const initialReview = {
	comment: '',
	rate: '5',
};

const AddComment = ({ asin, onAdded }) => {
	// Ogni pezzo di stato della vecchia classe diventa un useState
	const [review, setReview] = useState(initialReview);
	const [isLoading, setIsLoading] = useState(false); // true durante la POST
	const [fetchError, setFetchError] = useState(null);
	const [sent, setSent] = useState(false); // mostra il messaggio di conferma

	// Un solo handler: il name del campo è la chiave nello stato.
	// Forma funzionale: parte sempre dal valore più aggiornato
	const handleChange = (e) => {
		const { name, value } = e.target;
		setReview((prev) => ({ ...prev, [name]: value }));
	};

	// POST: salva la recensione sul libro selezionato (asin arriva da props).
	// elementId non sta nello stato: si aggiunge all'invio
	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		setFetchError(null);
		setSent(false);
		try {
			const response = await fetch(COMMENTS_URL, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					...authHeaders(),
				},
				body: JSON.stringify({
					comment: review.comment,
					rate: Number(review.rate),
					elementId: asin,
				}),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			setReview(initialReview);
			setSent(true);
			onAdded(); // Avvisa CommentArea: ricarica le recensioni
		} catch (err) {
			setFetchError(err.message);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Form onSubmit={handleSubmit}>
			<Form.Group className='mb-2' controlId={`comment-${asin}`}>
				<Form.Label className='small'>La tua recensione</Form.Label>
				<Form.Control
					as='textarea'
					rows={2}
					size='sm'
					name='comment'
					value={review.comment}
					onChange={handleChange}
					required
				/>
			</Form.Group>
			<Form.Group className='mb-2' controlId={`rate-${asin}`}>
				<Form.Label className='small'>Voto</Form.Label>
				<Form.Select
					size='sm'
					name='rate'
					value={review.rate}
					onChange={handleChange}
				>
					{[1, 2, 3, 4, 5].map((n) => (
						<option key={n} value={n}>
							{n}
						</option>
					))}
				</Form.Select>
			</Form.Group>
			<Button type='submit' size='sm' variant='dark' disabled={isLoading}>
				{isLoading ? (
					<>
						<Spinner
							animation='border'
							size='sm'
							role='status'
							className='me-2'
						/>
						Invio...
					</>
				) : (
					'Invia'
				)}
			</Button>
			{sent && (
				<Alert variant='success' className='small mt-2'>
					Recensione inviata!
				</Alert>
			)}
			{fetchError && (
				<div className='mt-2'>
					<ErrorAlert message={`recensione non salvata (${fetchError})`} />
				</div>
			)}
		</Form>
	);
};

export default AddComment;
