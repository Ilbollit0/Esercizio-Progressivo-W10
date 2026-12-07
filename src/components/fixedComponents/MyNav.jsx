import { Container, Nav, Navbar } from 'react-bootstrap';

const MyNav = () => {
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
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNav;
