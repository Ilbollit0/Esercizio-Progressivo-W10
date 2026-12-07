import { Component } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import './App.css';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import Welcome from './components/Welcome';
import AllTheBooks from './components/AllTheBooks';
import CommentArea from './components/CommentArea';

// Elevazione dello stato: AllTheBooks e CommentArea sono fratelli (sibling)
// e non possono condividere lo stato direttamente. Il libro selezionato
// sale quindi nello stato di App, il loro antenato comune.
class App extends Component {
	state = {
		selectedAsin: null, // asin del libro selezionato (null = nessuno)
	};

	// Callback passata in basso: SingleBook la chiama al click sulla copertina.
	// Un secondo click sullo stesso libro lo deseleziona.
	handleSelect = (asin) => {
		this.setState((prevState) => ({
			selectedAsin: prevState.selectedAsin === asin ? null : asin,
		}));
	};

	render() {
		const { selectedAsin } = this.state;

		return (
			<>
				<MyNav />
				<main>
					<Welcome />
					<Container>
						<Row className='g-4'>
							<Col md={8}>
								<AllTheBooks
									selectedAsin={selectedAsin}
									onSelect={this.handleSelect}
								/>
							</Col>
							{/* Sezione recensioni sempre visibile, accanto alla griglia */}
							<Col md={4}>
								<aside className='comments-panel'>
									<CommentArea asin={selectedAsin} />
								</aside>
							</Col>
						</Row>
					</Container>
				</main>
				<MyFooter />
			</>
		);
	}
}

export default App;
