[![CI Tests](https://github.com/westolt/Procedurally-Generated-Dungeon/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/westolt/Procedurally-Generated-Dungeon/actions/workflows/main.yml)

[![codecov](https://codecov.io/gh/westolt/Procedurally-Generated-Dungeon/branch/main/graph/badge.svg)](https://codecov.io/gh/westolt/Procedurally-Generated-Dungeon)

[Live Demo](https://backend-white-bush-6765.fly.dev/games/3)

# Procedurally-Generated-Dungeon

A procedurally generated dungeon in a 2D environment.

## How to run

Install [Node.js](https://nodejs.org/) (includes npm).

Install dependencies:

```bash
npm install
```

Start

```bash
npm run dev
```

Open the local URL shown in the terminal

Refresh the page to generate a new dungeon.

## Controls

Left mouse button: Move towards the clicked location.

## Changing the number of rooms

To change the number of rooms in the dungeon, open src/algorithms/dungeon and locate the following configuration:
```
// Configuration for dungeon generation
export const info: DungeonType = {
  size: 20,
  numberOfRooms: 10,
};
```
Change the value of numberOfRooms to any number between 3 and 10.
