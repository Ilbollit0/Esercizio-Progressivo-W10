import { Card } from 'react-bootstrap';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

// Torna un componente a funzione: non ha più uno stato suo.
// Se è selezionato lo decide App, che lo passa tramite props.
const SingleBook = ({ book, selected, onSelect }) => {
	return (
		<Card
			className={`h-100 ${selected ? 'border-danger border-3' : ''}`}
		>
			<Card.Img
				variant='top'
				src={book.img}
				alt={book.title}
				className='book-cover'
				role='button'
				onClick={() => onSelect(book.asin)} // comunicazione verso l'alto
			/>
			<Card.Body>
				<Card.Title className='fs-6'>{book.title}</Card.Title>
				<Card.Text>{euro.format(book.price)}</Card.Text>
			</Card.Body>
		</Card>
	);
};

export default SingleBook;
