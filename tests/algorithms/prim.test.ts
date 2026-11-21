import { describe, expect, it } from "vitest";
import { Coordinates } from "../../src/types";
import { prim } from "../../src/algorithms/prim";
import { euclideanDistance } from "../../src/algorithms/prim";
import { doBowyerWatson } from "../../src/algorithms/bowyerWatson";

const pointList1: Map<number, Coordinates> = new Map([
  [0, { x: 9, y: 3 }],
  [1, { x: 2, y: 7 }],
  [2, { x: 11, y: 7 }],
  [3, { x: 16, y: 14 }],
]);

const triangulation1: Map<number, [number, number, number]> = new Map([
  [10, [2, 1, 0]],
  [17, [3, 1, 2]],
]);

describe("prim's algorithm with four points", () => {
  it("returns a minimum spanning tree with three edges", () => {
    const result = prim(triangulation1, pointList1);

    expect(result).toBeDefined();
    expect(result!.size).toBe(3);
  });

  it("connects every point", () => {
    const result = prim(triangulation1, pointList1);

    expect(result).toBeDefined();
    if (!result) throw new Error("minimum spanning tree was not created");

    const connectedPoints = new Set<number>();

    for (const edge of result.values()) {
      connectedPoints.add(edge[0]);
      connectedPoints.add(edge[1]);
    }

    expect(connectedPoints.size).toBe(pointList1.size);
  });

  it("has the minimum total edge weight", () => {
    const result = prim(triangulation1, pointList1);

    expect(result).toBeDefined();
    if (!result) throw new Error("minimum spanning tree was not created");

    let totalWeight = 0;

    for (const [a, b] of result.values()) {
      totalWeight += euclideanDistance(pointList1.get(a)!, pointList1.get(b)!);
    }

    const expectedWeight = Math.sqrt(20) + Math.sqrt(65) + Math.sqrt(74);

    expect(totalWeight).toBeCloseTo(expectedWeight);
  });

  it("returns undefined when the triangulation is disconnected", () => {
    const points = new Map<number, Coordinates>([
      [0, { x: 2, y: 2 }],
      [1, { x: 6, y: 2 }],
      [2, { x: 10, y: 2 }],
      [3, { x: 14, y: 2 }],
    ]);

    const triangulation = new Map<number, [number, number, number]>([
      [0, [0, 1, 1]],
      [1, [2, 3, 3]],
    ]);

    const result = prim(triangulation, points);

    expect(result).toBeUndefined();
  });
});

const pointlist2: Map<number, Coordinates> = new Map<number, Coordinates>([
  [0, { x: 2, y: 2 }],
  [1, { x: 6, y: 2 }],
  [2, { x: 2, y: 6 }],
]);

const triangulation2: Map<number, [number, number, number]> = new Map([[0, [0, 1, 2]]]);

describe("prim's algorithm with three points", () => {
  it("connects three points with two edges", () => {
    const result = prim(triangulation2, pointlist2);

    expect(result).toBeDefined();
    expect(result!.size).toBe(2);
  });
});

const pointList3: Map<number, Coordinates> = new Map([
  [0, { x: 8, y: 4 }],
  [1, { x: 4, y: 7 }],
  [2, { x: 15, y: 7 }],
  [3, { x: 9, y: 8 }],
  [4, { x: 14, y: 11 }],
  [5, { x: 9, y: 12 }],
  [6, { x: 2, y: 15 }],
  [7, { x: 15, y: 15 }],
  [8, { x: 12, y: 3 }],
  [9, { x: 17, y: 3 }],
]);

describe("prim's algorithm with ten points", () => {
  it("creates a minimum spanning tree with nine edges", () => {
    const triangulation = doBowyerWatson(20, pointList3);

    expect(triangulation).toBeDefined();
    if (!triangulation) throw new Error("Triangulation was not created");

    const result = prim(triangulation, pointList3);

    expect(result).toBeDefined();
    if (!result) throw new Error("minimum spanning tree was not created");

    expect(result.size).toBe(9);
  });

  it("connects all ten points", () => {
    const triangulation = doBowyerWatson(20, pointList3);

    expect(triangulation).toBeDefined();
    if (!triangulation) throw new Error("Triangulation was not created");

    const result = prim(triangulation, pointList3);

    expect(result).toBeDefined();
    if (!result) throw new Error("minimum spanning tree was not created");

    const connectedPoints = new Set<number>();

    for (const edge of result.values()) {
      connectedPoints.add(edge[0]);
      connectedPoints.add(edge[1]);
    }

    expect(connectedPoints.size).toBe(pointList3.size);
  });
});
