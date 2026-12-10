import { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import './App.css';
import { ThemeContext } from './ThemeContext';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import Welcome from './components/Welcome';
import AllTheBooks from './components/AllTheBooks';
import CommentArea from './components/CommentArea';

// Elevazione dello stato: AllTheBooks e CommentArea sono fratelli (sibling)
// e non possono condividere lo stato direttamente. Il libro selezionato
// sta quindi nello stato di App, il loro antenato comune.
const App = () => {
	const [selectedAsin, setSelectedAsin] = useState(null); // null = nessuno
	const [theme, setTheme] = useState('light');

	// Sincronizza il tema con il DOM: Bootstrap 5.3 legge data-bs-theme su <html>
	useEffect(() => {
		document.documentElement.dataset.bsTheme = theme;
	}, [theme]);

	const toggleTheme = () =>
		setTheme((t) => (t === 'light' ? 'dark' : 'light'));

	// Callback passata in basso: SingleBook la chiama al click sulla copertina.
	// Un secondo click sullo stesso libro lo deseleziona
	const handleSelect = (asin) =>
		setSelectedAsin((prev) => (prev === asin ? null : asin));

	return (
		// React 19: il context si usa direttamente come Provider
		<ThemeContext value={{ theme, toggleTheme }}>
			<MyNav />
			<main>
				<Welcome />
				<Container>
					<Row className='g-4'>
						<Col md={8}>
							<AllTheBooks
								selectedAsin={selectedAsin}
								onSelect={handleSelect}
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
		</ThemeContext>
	);
};

export default App;
