// src/types/game.d.ts
// Define the shape of a single tile type (e.g., an index into your textures)
export type TileType = number;

// Define the shape of your map data (a 2D array of tile types)
export type MapData = TileType[][];

// Define the shape of the object that will hold your named Pixi textures
export interface TileTextures {
	[key: string]: PIXI.Texture;
}
