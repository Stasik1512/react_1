import logo		from './logo.svg';
import './App.css';
import Header	from './componens/Header';
import Footer	from './componens/Footer';
import Main		from './componens/Main';
import Nav		from './componens/Nav';
import data		from './db.json';

	function App()
	{
		let menu =
		{
			"Главная"	: "/index",
			"Новости"	: "/news",
			"Магазин"	: "/shop",
			"О компании": "/about",
			"Контакты"	: "/contacts",
		}
		let db = data.people;
		return (
			<div className="App">
				<Header />
				<Nav menu =	{ menu } />
				<Main db  =	{ db } />
				<Footer />
			</div>
		);
	}

export default App;
