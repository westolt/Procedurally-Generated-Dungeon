import { MinHeap } from "../helpers/minHeap";
import type { Coordinates } from "../types";

/**
 * Calculates the Manhattan distance between two points.
 * @param n The starting point.
 * @param goal The goal point.
 * @returns The Manhattan distance between the two points.
 */
export function manhattanDistance(n: Coordinates, goal: Coordinates): number {
  return Math.abs(goal.x - n.x) + Math.abs(goal.y - n.y);
}

/**
 * Calculates the Octile distance between two points.
 * @param n The starting point.
 * @param goal The goal point.
 * @returns The Octile distance between the two points.
 */
export function octileDistance(n: Coordinates, goal: Coordinates): number {
  const dx = Math.abs(goal.x - n.x);
  const dy = Math.abs(goal.y - n.y);
  return Math.SQRT2 * Math.min(dx, dy) + Math.abs(dx - dy);
}

/**
 * Inspects the neighbors of the current position from up, right, down and left.
 *
 * @param p Coordinates of the current point.
 * @returns The coordinates of the neighboring points.
 */
function findNeighbor(p: Coordinates, dungeonMap: Array<Array<0 | 1>> | undefined): Coordinates[] {
  if (dungeonMap != undefined) {
    const result: Coordinates[] = [];
    let up = false;
    let down = false;
    let left = false;
    let right = false;

    if (dungeonMap[p.y - 1]![p.x] == 1) {
      result.push({ x: p.x, y: p.y - 1 });
      up = true;
    }
    if (dungeonMap[p.y + 1]![p.x] == 1) {
      result.push({ x: p.x, y: p.y + 1 });
      down = true;
    }
    if (dungeonMap[p.y]![p.x - 1] == 1) {
      result.push({ x: p.x - 1, y: p.y });
      left = true;
    }
    if (dungeonMap[p.y]![p.x + 1] == 1) {
      result.push({ x: p.x + 1, y: p.y });
      right = true;
    }

    // Check diagonal tiles only if their neighbor tiles are 1
    if (up && left && dungeonMap[p.y - 1]![p.x - 1] == 1) {
      result.push({ x: p.x - 1, y: p.y - 1 });
    }
    if (up && right && dungeonMap[p.y - 1]![p.x + 1] == 1) {
      result.push({ x: p.x + 1, y: p.y - 1 });
    }
    if (down && left && dungeonMap[p.y + 1]![p.x - 1] == 1) {
      result.push({ x: p.x - 1, y: p.y + 1 });
    }
    if (down && right && dungeonMap[p.y + 1]![p.x + 1] == 1) {
      result.push({ x: p.x + 1, y: p.y + 1 });
    }

    return result;
  } else {
    return [
      { x: p.x, y: p.y - 1 },
      { x: p.x - 1, y: p.y },
      { x: p.x + 1, y: p.y },
      { x: p.x, y: p.y + 1 },
    ];
  }
}

/**
 * Creates the final path by tracing the previous coordinates back to the start.
 *
 * @param cameFrom A map containing the previous coordinates of each point.
 * @param current Coordinates of the current point. (End point)
 * @param start Coordinates of the starting position of the path.
 * @returns The coordinates of each step of the path.
 */
export function createPath(
  cameFrom: Map<string, Coordinates>,
  current: Coordinates,
  start: Coordinates,
): Coordinates[] {
  const path = [current];

  // Trace the path backwards until the starting position is reached
  while (current.x !== start.x || current.y !== start.y) {
    const previous = cameFrom.get(`${current.x},${current.y}`);

    if (!previous) return [];

    path.push(previous);
    current = previous;
  }

  // Reverse the path so it starts from the starting position
  return path.reverse();
}

/**
 * Creates a path using the A* algorithm.
 *
 * @param start Coordinates of the starting position of the path.
 * @param goal Coordinates of the ending position of the path.
 * @returns The coordinates of each step of the path.
 */
export function aStar(
  start: Coordinates,
  goal: Coordinates,
  dungeonMap: Array<Array<0 | 1>> | undefined,
): Coordinates[] | undefined {
  const openSet = new MinHeap();

  // Add the starting position to the open set with an initial weight of zero
  // Weight = fCost = gCost + estimated cost from the current point to the goal.
  openSet.add({ points: [start.x, start.y], weight: 0 });

  const cameFrom = new Map<string, Coordinates>([]);

  // gCost = Cost of the path from the start to the current point.
  // Set the initial cost of reaching the starting position to zero
  const gCost = new Map<string, number>([[`${start.x},${start.y}`, 0]]);

  const heuristic = dungeonMap ? octileDistance : manhattanDistance;

  // Search for the path until the open set is empty
  while (openSet.size() !== 0) {
    // Extract the point with the lowest fCost from the open set
    const current = openSet.extractMin();

    if (!current) {
      throw new Error("Something went wrong");
    }

    const currentGCost = gCost.get(`${current.points[0]},${current.points[1]}`)!;

    const currentFScore =
      currentGCost + heuristic({ x: current.points[0], y: current.points[1] }, goal);

    // Skip outdated entries
    if (current.weight > currentFScore) {
      continue;
    }

    // Check if the goal has been reached
    if (current?.points[0] === goal.x && current?.points[1] === goal.y) {
      const path = createPath(cameFrom, { x: current.points[0], y: current.points[1] }, start);

      return path;
    }

    // Find the neighboring points of the current position
    const neighbors: Coordinates[] = findNeighbor(
      { x: current.points[0], y: current.points[1] },
      dungeonMap,
    );

    // Evaluate each neighboring point
    for (const neighbor of neighbors) {
      // Calculate the cost of reaching the neighbor from the current position
      const dx = Math.abs(neighbor.x - current.points[0]);
      const dy = Math.abs(neighbor.y - current.points[1]);

      // Diagonal movement costs sqrt(2), while horizontal and vertical movement costs 1
      const movementCost = dx == 1 && dy == 1 ? Math.SQRT2 : 1;

      const tentativeGCost = gCost.get(`${current.points[0]},${current.points[1]}`)! + movementCost;

      // Get the previously recorded cost of reaching the neighbor
      let neighborCost = gCost.get(`${neighbor.x},${neighbor.y}`);

      // Set a high initial cost if the neighbor has not been visited before
      if (neighborCost == undefined) {
        neighborCost = 9999;
      }

      // Update the neighbor if a cheaper path has been found
      if (tentativeGCost < neighborCost) {
        // Store the current position as the neighbor's previous point
        cameFrom.set(`${neighbor.x},${neighbor.y}`, { x: current.points[0], y: current.points[1] });

        // Update the cost of reaching the neighbor
        gCost.set(`${neighbor.x},${neighbor.y}`, tentativeGCost);

        // Add the neighbor to the open set
        openSet.add({
          points: [neighbor.x, neighbor.y],
          weight: tentativeGCost + heuristic(neighbor, goal),
        });
      }
    }
  }
  return;
}
