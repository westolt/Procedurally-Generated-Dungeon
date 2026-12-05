import { describe, expect, it } from "vitest";
import { aStar, manhattanDistance } from "../../src/algorithms/aStar";

const testMap: (0 | 1)[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

function createTestMap(): (0 | 1)[][] {
  return testMap.map((row) => [...row]);
}

describe("manhattanDistance", () => {
  it("calculates the distance between two points", () => {
    expect(manhattanDistance({ x: 2, y: 3 }, { x: 7, y: 8 })).toBe(10);
    expect(manhattanDistance({ x: 8, y: 9 }, { x: 3, y: 2 })).toBe(12);
  });

  it("calculates horizontal and vertical distances", () => {
    expect(manhattanDistance({ x: 2, y: 5 }, { x: 9, y: 5 })).toBe(7);
    expect(manhattanDistance({ x: 4, y: 2 }, { x: 4, y: 9 })).toBe(7);
  });
});

describe("aStar for creating a path", () => {
  it("creates a path between two horizontally aligned rooms", () => {
    const map = createTestMap();
    const originalMap = createTestMap();

    const start = { x: 4, y: 4 };
    const goal = { x: 14, y: 4 };

    const result = aStar(start, goal, undefined);

    if (!result) throw new Error("Path not created");

    for (const tile of result) {
      map![tile.y]![tile.x] = 1;
    }

    for (let x = 6; x < 13; x++) {
      expect(map![4]![x]).toBe(1);
      expect(originalMap[4]![x]).toBe(0);
    }
  });

  it("creates a path between two vertically aligned rooms", () => {
    const map = createTestMap();
    const originalMap = createTestMap();

    const start = { x: 4, y: 4 };
    const goal = { x: 4, y: 14 };

    const result = aStar(start, goal, undefined);
    if (!result) throw new Error("Path not created");

    for (const tile of result) {
      map![tile.y]![tile.x] = 1;
    }

    for (let y = 6; y < 13; y++) {
      expect(map![y]![4]).toBe(1);
      expect(originalMap[y]![4]).toBe(0);
    }
  });

  it("creates a path between diagonally positioned rooms", () => {
    const map = createTestMap();
    const originalMap = createTestMap();

    const start = { x: 4, y: 4 };
    const goal = { x: 9, y: 9 };

    const result = aStar(start, goal, undefined);

    if (!result) throw new Error("Path not created");

    for (const tile of result) {
      map![tile.y]![tile.x] = 1;
    }

    expect(map![5]![6]).toBe(1);
    expect(map![6]![6]).toBe(1);
    expect(map![6]![7]).toBe(1);
    expect(map![8]![7]).toBe(1);
    expect(map![9]![7]).toBe(1);
    expect(map![9]![7]).toBe(1);

    expect(originalMap![5]![6]).toBe(0);
    expect(originalMap![6]![6]).toBe(0);
    expect(originalMap![6]![7]).toBe(0);
    expect(originalMap![8]![7]).toBe(0);
    expect(originalMap![9]![7]).toBe(0);
    expect(originalMap![9]![7]).toBe(0);
  });
});

const testMapWithPaths: (0 | 1)[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0],
  [0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
  [0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

describe("aStar for finding a path", () => {
  it("does not move through walls", () => {
    const start = { x: 2, y: 5 };
    const goal = { x: 4, y: 12 };

    const result = aStar(start, goal, testMapWithPaths);

    expect(result).toBeDefined();
    if (!result) throw new Error("Path not found");

    expect(result[0]).toEqual(start);
    expect(result[result.length - 1]).toEqual(goal);

    for (const tile of result) {
      expect(testMapWithPaths[tile.y]![tile.x]).toBe(1);
    }
  });

  it("returns undefined when no path exists", () => {
    const start = { x: 2, y: 5 };
    const goal = { x: 10, y: 10 };

    const result = aStar(start, goal, testMap);

    expect(result).toBeUndefined();
  });
});
