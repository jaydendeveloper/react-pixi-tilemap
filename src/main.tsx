import { extend } from "@pixi/react";
import { CompositeTilemap } from "@pixi/tilemap";
import { Container, Text } from "pixi.js";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

extend({
	Text,
	Container,
	CompositeTilemap,
});

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
