import { Tiles } from "./game.ts";

export function prettyPrintTiles(world: Tiles): string {
  const shades = [" ", "░", "▒", "▓", "█"];
  const maxIndex = shades.length - 1;

  let output = "";

  for (let y = 0; y < world.length; y++) {
    for (let x = 0; x < world[y].length; x++) {
      const value = world[y][x]; // assumed 0 -> 1

      const index = Math.round(value * maxIndex);
      const char = shades[index];
      output += char + char;
    }
    output += "\n";
  }

  return output;
}
