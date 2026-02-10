import "./App.css";
import Mytilemap2 from "./components/MyTilemap2";
import PixiApplication from "./components/PixiApplication";

function App() {
	return (
		<PixiApplication>
			<Mytilemap2 />
			<pixiText text={"npm install pixi.js@^8.2.6 @pixi/react"} x={10} y={10} />
		</PixiApplication>
	);
}

export default App;
