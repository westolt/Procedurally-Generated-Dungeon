import { describe, it, expect } from "vitest";
import { doBowyerWatson } from "../src/algorithms/bowyerWatson";
import { prim } from "../src/algorithms/prim";
import { aStar } from "../src/algorithms/aStar";
import type { Coordinates } from "../src/types";
import { generateDungeonMap } from "../src/algorithms/dungeon";

describe("Algorithm performance tests", () => {
  const runs = 100;

  const pointList = new Map<number, Coordinates>([
    [0, { x: 5, y: 1 }],
    [1, { x: 9, y: 1 }],
    [2, { x: 16, y: 2 }],
    [3, { x: 1, y: 4 }],
    [4, { x: 8, y: 5 }],
    [5, { x: 15, y: 9 }],
    [6, { x: 3, y: 11 }],
    [7, { x: 10, y: 12 }],
    [8, { x: 14, y: 13 }],
    [9, { x: 6, y: 16 }],
  ]);

  const dungeonSize = 60;

  it("Bowyer-Watson performance", () => {
    let totalTime = 0;

    for (let i = 0; i < runs; i++) {
      const startTime = performance.now();
      doBowyerWatson(dungeonSize, pointList);
      const endTime = performance.now();

      totalTime += endTime - startTime;
    }

    console.log(`Bowyer-Watson: ${(totalTime / runs).toFixed(5)} ms`);
  });

  it("Prim performance", () => {
    const triangulation = doBowyerWatson(dungeonSize, pointList);
    expect(triangulation).toBeDefined();

    let totalTime = 0;

    for (let i = 0; i < runs; i++) {
      const startTime = performance.now();
      prim(triangulation!, pointList);
      const endTime = performance.now();

      totalTime += endTime - startTime;
    }

    console.log(`Prim: ${(totalTime / runs).toFixed(5)} ms`);
  });

  const pointList100 = new Map<number, Coordinates>();

  for (let i = 0; i < 100; i++) {
    pointList100.set(i, {
      x: (i % 10) * 5 + 2,
      y: Math.floor(i / 10) * 5 + 2,
    });
  }

  it("Bowyer-Watson performance (100 points)", () => {
    let totalTime = 0;

    for (let i = 0; i < runs; i++) {
      const startTime = performance.now();
      doBowyerWatson(60, pointList100);
      const endTime = performance.now();

      totalTime += endTime - startTime;
    }

    console.log(`Bowyer-Watson (100 points): ${(totalTime / runs).toFixed(5)} ms`);
  });

  it("Prim performance (100 points)", () => {
    const triangulation = doBowyerWatson(60, pointList100);
    expect(triangulation).toBeDefined();

    let totalTime = 0;

    for (let i = 0; i < runs; i++) {
      const startTime = performance.now();
      prim(triangulation!, pointList100);
      const endTime = performance.now();

      totalTime += endTime - startTime;
    }

    console.log(`Prim (100 points): ${(totalTime / runs).toFixed(5)} ms`);
  });

  it("Manhattan A* performance", () => {
    const start: Coordinates = { x: 5, y: 1 };
    const goal: Coordinates = { x: 6, y: 16 };

    let totalTime = 0;

    for (let i = 0; i < runs; i++) {
      const startTime = performance.now();
      aStar(start, goal, undefined);
      const endTime = performance.now();

      totalTime += endTime - startTime;
    }

    console.log(`A* (Manhattan): ${(totalTime / runs).toFixed(5)} ms`);
  });

  it("Octile A* player path performance", () => {
    const points: Coordinates[] = [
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
    const map = generateDungeonMap(points);
    const start: Coordinates = { x: 5, y: 1 };
    const goal: Coordinates = { x: 6, y: 16 };

    let totalTime = 0;

    for (let i = 0; i < runs; i++) {
      const startTime = performance.now();
      const path = aStar(start, goal, map);
      expect(path).toBeDefined();
      const endTime = performance.now();

      totalTime += endTime - startTime;
    }

    console.log(`A* (Octile) : ${(totalTime / runs).toFixed(5)} ms`);
  });
});
