import { Component } from 'react';
import { Card, Modal } from 'react-bootstrap';
import CommentArea from './CommentArea';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

// Diventa una classe: ogni libro ricorda nel suo stato se è selezionato
class SingleBook extends Component {
	state = {
		selected: false,
	};

	openReviews = () => this.setState({ selected: true });

	closeReviews = () => this.setState({ selected: false });

	render() {
		const { book } = this.props; // Il libro arriva dal padre (AllTheBooks)
		const { selected } = this.state;

		return (
			<>
				<Card className='h-100'>
					<Card.Img
						variant='top'
						src={book.img}
						alt={book.title}
						className='book-cover'
						role='button'
						onClick={this.openReviews}
					/>
					<Card.Body>
						<Card.Title className='fs-6'>{book.title}</Card.Title>
						<Card.Text>{euro.format(book.price)}</Card.Text>
					</Card.Body>
				</Card>

				{/* La modale compare solo per il libro selezionato */}
				{/* CommentArea viene montata all'apertura (componentDidMount → GET)
				    e smontata alla chiusura (componentWillUnmount → abort della richiesta).
				    scrollable: con tante recensioni scorre solo il contenuto della modale */}
				<Modal
					show={selected}
					onHide={this.closeReviews}
					centered
					scrollable
				>
					<Modal.Header closeButton>
						<Modal.Title className='fs-5'>{book.title}</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						<CommentArea asin={book.asin} />
					</Modal.Body>
				</Modal>
			</>
		);
	}
}

export default SingleBook;
