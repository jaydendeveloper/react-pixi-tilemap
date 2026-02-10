import "./App.css";
import { default as Mytilemap } from "./components/MyTilemap";
import PixiApplication from "./components/PixiApplication";

function App() {
	return (
		<PixiApplication>
			<Mytilemap />
			<pixiText text={"npm install pixi.js@^8.2.6 @pixi/react"} x={10} y={10} />
		</PixiApplication>
	);
}

export default App;
