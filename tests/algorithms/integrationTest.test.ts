import { describe, expect, it } from "vitest";
import { generateDungeonMap } from "../../src/algorithms/dungeon";
import { aStar } from "../../src/algorithms/aStar";
import type { Coordinates } from "../../src/types";

const manualCoordinates: Coordinates[] = [
  { x: 5, y: 1 },
  { x: 9, y: 1 },
  { x: 16, y: 2 },
  { x: 1, y: 4 },
  { x: 8, y: 5 },
  { x: 15, y: 9 },
  { x: 3, y: 11 },
  { x: 10, y: 12 },
  { x: 14, y: 13 },
  { x: 6, y: 16 },
];

describe("Integration tests for dungeon generation", () => {
  it("generates a connected dungeon and finds a path through it", () => {
    const dungeonMap = generateDungeonMap(manualCoordinates);

    expect(dungeonMap).toBeDefined();
    if (!dungeonMap) throw new Error("Dungeon map was not created");

    expect(dungeonMap).toHaveLength(20);

    for (const row of dungeonMap) {
      expect(row).toHaveLength(20);
    }

    const start = { x: 2, y: 5 };
    const goal = { x: 4, y: 12 };

    const result = aStar(start, goal, dungeonMap);

    expect(result).toBeDefined();
    if (!result) throw new Error("Path not found");

    expect(result[0]).toEqual(start);
    expect(result[result.length - 1]).toEqual(goal);

    for (const tile of result) {
      expect(dungeonMap[tile.y]![tile.x]).toBe(1);
    }
  });
});
