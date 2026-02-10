import { useApplication } from "@pixi/react";
import { CompositeTilemap } from "@pixi/tilemap";
import { Graphics, Texture } from "pixi.js";
import { useEffect } from "react";
const Mytilemap2 = () => {
	const { app } = useApplication();

	useEffect(() => {
		const tilemap = new CompositeTilemap();
		const tileTypes: number[][] = [];
		const tileSize = 16;

		let isdrawing = false;
		let lastTileX = -1;
		let lastTileY = -1;

		const graphics1 = new Graphics()
			.rect(0, 0, tileSize, tileSize)
			.fill("#ffffff");
		const graphics2 = new Graphics()
			.rect(0, 0, tileSize, tileSize)
			.fill("#c30010");

		const texture1 = app.renderer.generateTexture(graphics1);
		const texture2 = app.renderer.generateTexture(graphics2);

		const textures: Record<number, Texture> = {
			0: texture1,
			1: texture2,
		};

		// Initialize empty tiles
		for (let y = 0; y < 100; y++) {
			tileTypes[y] = [];
			for (let x = 0; x < 100; x++) {
				tileTypes[y][x] = 0;
			}
		}

		//fill timemap with tiles
		const renderTilemap = () => {
			tilemap.clear();
			for (let y = 0; y < 100; y++) {
				for (let x = 0; x < 100; x++) {
					const texture = textures[tileTypes[y][x]];
					tilemap.tile(texture, x * tileSize, y * tileSize).zIndex =
						y * 100 + x;
				}
			}
		};

		renderTilemap();

		app.stage.addChild(tilemap);

		tilemap.interactive = true;
		tilemap.eventMode = "dynamic";

		tilemap.on("pointerdown", (event) => {
			isdrawing = true;
			const localPos = event.getLocalPosition(tilemap);
			const tileX = Math.floor(localPos.x / tileSize);
			const tileY = Math.floor(localPos.y / tileSize);
			if (isdrawing) {
				tileTypes[tileY][tileX] = 1;
				renderTilemap();
			}
		});

		tilemap.on("pointerup", () => {
			isdrawing = false;
		});

		tilemap.on("pointerupoutside", () => {
			isdrawing = false;
		});

		tilemap.on("pointermove", (event) => {
			const localPos = event.getLocalPosition(tilemap);
			const tileX = Math.floor(localPos.x / tileSize);
			const tileY = Math.floor(localPos.y / tileSize);

			if (tileX !== lastTileX || tileY !== lastTileY) {
				lastTileX = tileX;
				lastTileY = tileY;
				if (isdrawing) {
					tileTypes[tileY][tileX] = 1;
					renderTilemap();
				}
			}
		});

		return () => {
			app.stage.removeChild(tilemap);
			tilemap.destroy();
		};
	}, [app]);

	return null;
};

export default Mytilemap2;
