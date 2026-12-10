import { useContext } from 'react';
import { Button, Container, Nav, Navbar } from 'react-bootstrap';
import { ThemeContext } from '../../ThemeContext';

const MyNav = () => {
	// useContext: legge tema e funzione direttamente da App, senza props
	const { theme, toggleTheme } = useContext(ThemeContext);

	return (
		<Navbar expand='lg' bg='dark' data-bs-theme='dark'>
			<Container>
				<Navbar.Brand href='#'>EpiBooks</Navbar.Brand>
				<Navbar.Toggle aria-controls='main-navbar' />
				<Navbar.Collapse id='main-navbar'>
					<Nav className='me-auto'>
						<Nav.Link href='#'>Home</Nav.Link>
						<Nav.Link href='#'>About</Nav.Link>
						<Nav.Link href='#'>Browse</Nav.Link>
					</Nav>
					<Button variant='outline-light' size='sm' onClick={toggleTheme}>
						{theme === 'light' ? 'Tema scuro' : 'Tema chiaro'}
					</Button>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNav;
