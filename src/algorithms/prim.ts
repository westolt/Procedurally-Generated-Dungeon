import type { Coordinates } from "../types";
import { MinHeap } from "../helpers/minHeap";

/**
 * Calculates the euclidean distance between two points.
 * @param n The starting point.
 * @param goal The goal point.
 * @returns The euclidean distance between the two points.
 */
export function euclideanDistance(n: Coordinates, goal: Coordinates): number {
  return Math.sqrt((goal.x - n.x) ** 2 + (goal.y - n.y) ** 2);
}

/**
 * Creates a minimum spanning tree using Prim's algorithm.
 *
 * @param triangulation A map containing the triangles and their vertices.
 * @param pointList A map containing the keys and coordinates of the points.
 * @returns A map containing the edges of the minimum spanning tree.
 */
export function prim(
  triangulation: Map<number, [number, number, number]>,
  pointList: Map<number, Coordinates>,
) {
  const triangleKeys = [...triangulation.keys()];
  const candidateEdges = new MinHeap();
  const visited = new Set<number>();
  const minimumSpanningTree = new Map<number, [number, number]>();

  // Add the starting point to the visited set
  visited.add(0);

  let count = 0;

  /**
   * Finds and adds the neighboring points of a given point to the heap.
   *
   * @param i The key of the current point.
   */
  function addNeighbors(i: number) {
    const target = pointList.get(i);
    const connectedToTarget = new Set<number>();

    // Find all triangles containing the current point
    for (let j = 0; j < triangleKeys.length; j++) {
      const triangle = triangulation.get(triangleKeys[j]!);

      if (triangle!.includes(i)) {
        // Add the other two vertices of the triangle as neighbors
        for (let p = 0; p < 3; p++) {
          if (triangle![p] !== i) {
            connectedToTarget.add(triangle![p]!);
          }
        }
      }
    }

    // Calculate distances to all unvisited neighboring points
    for (const point of connectedToTarget) {
      if (visited.has(point)) continue;

      const pointCoordinates = pointList.get(point);
      const distance = euclideanDistance(pointCoordinates!, target!);

      // Add the edge to the heap if its distance is greater than zero
      if (distance > 0) {
        candidateEdges.add({
          points: [i, point],
          weight: distance,
        });
      }
    }
  }

  // Add the neighbors of the starting point to the heap
  addNeighbors(0);

  // Continue until all points have been visited
  while (visited.size < pointList.size) {
    // Extract the edge with the lowest distance from the heap
    const next = candidateEdges.extractMin();

    if (!next) {
      return;
    }

    const [a, b] = next.points;

    // Skip the edge if both of its points have already been visited
    if (visited.has(a) && visited.has(b)) {
      continue;
    }

    // Add the selected edge to the minimum spanning tree
    minimumSpanningTree.set(count, next.points);
    count++;

    // Find the unvisited point connected by the selected edge
    const newPoint = visited.has(a) ? b : a;
    visited.add(newPoint);

    // Add the neighbors of the new visited point to the heap
    addNeighbors(newPoint);
  }

  return minimumSpanningTree;
}
