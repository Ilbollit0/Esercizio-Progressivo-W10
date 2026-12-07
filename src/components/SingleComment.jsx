import { Button, ListGroup } from 'react-bootstrap';

// Voto sempre tra 0 e 5 (repeat con un numero negativo darebbe errore)
const stars = (rate) => Math.min(5, Math.max(0, Number(rate) || 0));

// Una singola recensione: stelle, testo e pulsante per eliminarla
const SingleComment = ({ comment, onDelete }) => {
	return (
		<ListGroup.Item
			as='li'
			className='d-flex justify-content-between align-items-start gap-2 small'
		>
			<div>
				<span className='text-warning'>
					{'★'.repeat(stars(comment.rate))}
					{'☆'.repeat(5 - stars(comment.rate))}
				</span>
				<br />
				{comment.comment}
			</div>
			<Button
				variant='outline-danger'
				size='sm'
				aria-label='Elimina la recensione'
				onClick={() => onDelete(comment._id)}
			>
				Elimina
			</Button>
		</ListGroup.Item>
	);
};

export default SingleComment;
