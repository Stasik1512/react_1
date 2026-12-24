import './Main.css';
import Card from './Card'
function Main(probs)
{
	console.log(probs.db);
	return (
		<main>
			{
				Object.keys(probs.db).map
				(
					index =>
					{
						//console.log(probs.db[index]);
						return (
							<Card human={probs.db[index] }></Card>
							//<img src={probs.db[index].photo} />
						)

					}
				)
			}
		</main>
	)
}
export default Main;