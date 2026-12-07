import { Component } from 'react';
import { Button, ButtonGroup, Col, Form, Row } from 'react-bootstrap';
import fantasy from '../data/fantasy.json';
import SingleBook from './SingleBook';

// I tre ordinamenti: ogni chiave corrisponde a un button
const sorters = {
	title: (a, b) => a.title.localeCompare(b.title),
	priceAsc: (a, b) => a.price - b.price,
	priceDesc: (a, b) => b.price - a.price,
};

// Opzioni della select "Prezzo massimo" ('' = tutti i prezzi)
const priceOptions = [10, 15, 20];

class AllTheBooks extends Component {
	state = {
		filters: {
			query: '',
			maxPrice: '',
		},
		order: 'title',
	};

	// Un solo handler per tutti i campi: il name dell'input è la chiave nello stato
	handleChange = (e) => {
		const { name, value } = e.target;
		this.setState((prevState) => ({
			filters: {
				...prevState.filters, // lascia invariati gli altri filtri
				[name]: value, // aggiorna solo il campo modificato
			},
		}));
	};

	render() {
		const { filters, order } = this.state; // Destrutturazione dello stato
		const textSearch = filters.query.trim().toLowerCase();

		// Filtro in tempo reale (titolo + prezzo massimo), poi ordinamento.
		// toSorted crea un nuovo array: il JSON originale non viene modificato
		const books = fantasy
			.filter((book) => book.title.toLowerCase().includes(textSearch))
			.filter(
				(book) =>
					filters.maxPrice === '' ||
					book.price <= Number(filters.maxPrice),
			)
			.toSorted(sorters[order]);

		return (
			<section>
				<Form onSubmit={(e) => e.preventDefault()}>
					<Row className='g-2 mb-3'>
						<Col md={8}>
							<Form.Group controlId='query'>
								<Form.Label>Cerca un libro</Form.Label>
								<Form.Control
									type='search'
									name='query'
									placeholder='Titolo...'
									value={filters.query}
									onChange={this.handleChange}
								/>
							</Form.Group>
						</Col>
						<Col md={4}>
							<Form.Group controlId='maxPrice'>
								<Form.Label>Prezzo massimo</Form.Label>
								<Form.Select
									name='maxPrice'
									value={filters.maxPrice}
									onChange={this.handleChange}
								>
									<option value=''>Tutti</option>
									{priceOptions.map((price) => (
										<option key={price} value={price}>
											Fino a {price} €
										</option>
									))}
								</Form.Select>
							</Form.Group>
						</Col>
					</Row>
				</Form>

				<ButtonGroup size='sm' className='mb-2'>
					<Button
						variant={order === 'title' ? 'dark' : 'outline-dark'}
						onClick={() => this.setState({ order: 'title' })}
					>
						Titolo
					</Button>
					<Button
						variant={order === 'priceAsc' ? 'dark' : 'outline-dark'}
						onClick={() => this.setState({ order: 'priceAsc' })}
					>
						Prezzo ↑
					</Button>
					<Button
						variant={order === 'priceDesc' ? 'dark' : 'outline-dark'}
						onClick={() => this.setState({ order: 'priceDesc' })}
					>
						Prezzo ↓
					</Button>
				</ButtonGroup>

				<p className='text-body-secondary'>{books.length} libri trovati</p>

				{books.length === 0 && (
					<p className='text-secondary'>
						Nessun libro corrisponde alla ricerca
					</p>
				)}

				<Row className='g-3'>
					{books.map((book) => (
						<Col xs={6} lg={4} key={book.asin}>
							{/* selectedAsin e onSelect arrivano da App e passano a SingleBook */}
							<SingleBook
								book={book}
								selected={book.asin === this.props.selectedAsin}
								onSelect={this.props.onSelect}
							/>
						</Col>
					))}
				</Row>
			</section>
		);
	}
}

export default AllTheBooks;
