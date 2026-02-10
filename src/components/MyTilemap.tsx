import { useApplication } from "@pixi/react";
import { CompositeTilemap } from "@pixi/tilemap";
import { Graphics, Texture } from "pixi.js";
import { useEffect, useRef } from "react";

const MyTilemap = () => {
	const { app } = useApplication();
	const tilemapRef = useRef<CompositeTilemap | null>(null);

	useEffect(() => {
		const tilemap = new CompositeTilemap();
		tilemapRef.current = tilemap;

		const tileSize = 32;

		// Create a highlight overlay for hover effect
		const hoverOverlay = new Graphics();
		hoverOverlay.rect(0, 0, tileSize, tileSize);
		hoverOverlay.fill({ color: 0xffffff, alpha: 0.3 });
		hoverOverlay.visible = false;

		// Track painted tiles and their overlays
		const paintedTiles = new Map<string, Graphics>();
		let isDrawing = false;
		const canvas = document.createElement("canvas");
		canvas.width = tileSize;
		canvas.height = tileSize;
		const ctx = canvas.getContext("2d")!;

		ctx.fillStyle = "#4a9eff";
		ctx.fillRect(0, 0, tileSize, tileSize);
		ctx.strokeStyle = "#2a7ecf";
		ctx.lineWidth = 2;
		ctx.strokeRect(0, 0, tileSize, tileSize);

		const tileTexture = Texture.from(canvas);

		const gridWidth = 100;
		const gridHeight = 100;

		for (let y = 0; y < gridHeight; y++) {
			for (let x = 0; x < gridWidth; x++) {
				if ((x + y) % 2 === 0) {
					tilemap.tile(tileTexture, x * tileSize, y * tileSize);
				} else {
					const canvas2 = document.createElement("canvas");
					canvas2.width = tileSize;
					canvas2.height = tileSize;
					const ctx2 = canvas2.getContext("2d")!;
					ctx2.fillStyle = "#6fbf4a";
					ctx2.fillRect(0, 0, tileSize, tileSize);
					ctx2.strokeStyle = "#4f9f2a";
					ctx2.lineWidth = 2;
					ctx2.strokeRect(0, 0, tileSize, tileSize);
					const altTexture = Texture.from(canvas2);

					tilemap.tile(altTexture, x * tileSize, y * tileSize);
				}
			}
		}

		tilemap.eventMode = "dynamic";

		const paintTile = (tileX: number, tileY: number) => {
			const key = `${tileX},${tileY}`;
			if (!paintedTiles.has(key)) {
				const overlay = new Graphics();
				overlay.rect(0, 0, tileSize, tileSize);
				overlay.fill({ color: 0xffffff, alpha: 0.3 });
				overlay.position.set(tileX * tileSize, tileY * tileSize);
				tilemap.addChild(overlay);
				paintedTiles.set(key, overlay);
			}
		};

		tilemap.on("pointerdown", (event) => {
			isDrawing = true;
			const localPos = event.getLocalPosition(tilemap);
			const tileX = Math.floor(localPos.x / tileSize);
			const tileY = Math.floor(localPos.y / tileSize);
			paintTile(tileX, tileY);
		});

		tilemap.on("pointermove", (event) => {
			const localPos = event.getLocalPosition(tilemap);
			const tileX = Math.floor(localPos.x / tileSize);
			const tileY = Math.floor(localPos.y / tileSize);

			// Show hover overlay on the hovered tile
			hoverOverlay.visible = true;
			hoverOverlay.position.set(tileX * tileSize, tileY * tileSize);

			// If drawing, paint the tile
			if (isDrawing) {
				paintTile(tileX, tileY);
			}
		});

		tilemap.on("pointerup", () => {
			isDrawing = false;
		});

		tilemap.on("pointerupoutside", () => {
			isDrawing = false;
		});

		tilemap.on("pointerout", () => {
			hoverOverlay.visible = false;
		});

		tilemap.zIndex = -10;
		app.stage.addChild(tilemap);
		tilemap.addChild(hoverOverlay);

		// Cleanup
		return () => {
			app.stage.removeChild(tilemap);
			hoverOverlay.destroy();
			tilemap.destroy();
		};
	}, [app]);

	return null;
};

export default MyTilemap;
