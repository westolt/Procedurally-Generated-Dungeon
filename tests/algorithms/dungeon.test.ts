import { describe, expect, it, vi } from "vitest";
import { generateDungeonMap, info, pointList } from "../../src/algorithms/dungeon";
import { Coordinates } from "../../src/types";

describe("generateDungeonMap", () => {
  it("should generate a 20x20 dungeon map", () => {
    const result = generateDungeonMap(undefined);

    expect(result).toHaveLength(20);

    for (const row of result!) {
      expect(row).toHaveLength(20);
    }
  });

  it("should keep the map borders empty", () => {
    const result = generateDungeonMap(undefined);

    for (let x = 0; x < 20; x++) {
      expect(result![0]![x]).toBe(0);
      expect(result![19]![x]).toBe(0);
    }

    for (let y = 0; y < 20; y++) {
      expect(result![y]![0]).toBe(0);
      expect(result![y]![19]).toBe(0);
    }
  });

  it("should generate the configured number of rooms", () => {
    const result = generateDungeonMap(undefined);

    expect(result).toBeDefined();
    expect(pointList.size).toBe(info.numberOfRooms);
  });

  it("should not generate overlapping rooms", () => {
    generateDungeonMap(undefined);

    const rooms = Array.from(pointList.values());

    for (let i = 0; i < rooms.length; i++) {
      for (let j = i + 1; j < rooms.length; j++) {
        const dx = Math.abs(rooms[i]!.x - rooms[j]!.x);
        const dy = Math.abs(rooms[i]!.y - rooms[j]!.y);

        expect(dx >= 4 || dy >= 4).toBe(true);
      }
    }
  });

  // info.numberOfRooms must be set to 10 for this test to work correctly.
  it("should generate a new map if all rooms cannot be placed", () => {
    const roomPositions: Coordinates[] = [
      { x: 3, y: 3 },
      { x: 8, y: 3 },
      { x: 13, y: 3 },
      { x: 3, y: 8 },
      { x: 8, y: 8 },
      { x: 13, y: 8 },
      { x: 3, y: 13 },
      { x: 8, y: 13 },
      { x: 13, y: 13 },
    ];

    const spy = vi.spyOn(console, "log");

    const result = generateDungeonMap(roomPositions);

    expect(spy).toHaveBeenCalledWith("Could not fit all rooms. Generating a new map...");

    expect(result).toHaveLength(info.size);
    expect(pointList.size).toBe(info.numberOfRooms);

    spy.mockRestore();
  });
});
