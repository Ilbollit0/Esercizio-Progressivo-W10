import './App.css';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import Welcome from './components/Welcome';
import AllTheBooks from './components/AllTheBooks';

function App() {
	return (
		<>
			<MyNav />
			<main>
				<Welcome />
				<AllTheBooks />
			</main>
			<MyFooter />
		</>
	);
}

export default App;
