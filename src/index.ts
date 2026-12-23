import { Application, Container, Graphics } from "pixi.js";
import { generateDungeonMap, pointList } from "./algorithms/dungeon";
import { aStar } from "./algorithms/aStar";
import type { Coordinates } from "./types";

async function startGame() {
  // Create a new application
  const app = new Application();

  // Initialize the application
  await app.init({ background: "#374050", resizeTo: window });

  // Append the application canvas to the document body
  document.body.appendChild(app.canvas);

  // Create the world container
  const world = new Container();

  const dungeonMap = generateDungeonMap(undefined);

  if (!dungeonMap) {
    throw new Error("Error generating a dungeon map");
  }

  // Get a random spawn point for the player
  const randomPoint = Math.floor(Math.random() * pointList.size);
  let rP2 = randomPoint;
  while (rP2 === randomPoint) {
    rP2 = Math.floor(Math.random() * pointList.size);
  }
  const spawnPoint = pointList.get(randomPoint);
  const doorPoint = rP2 != randomPoint && pointList.get(rP2);

  if (!spawnPoint) {
    throw new Error("Could not get a spawn point.");
  }

  if (!doorPoint) {
    throw new Error("Could not get a door point.");
  }

  function drawDungeon() {
    for (let i = 0; i < 20; ++i) {
      const row = dungeonMap![i]!;
      for (let j = 0; j < 20; j++) {
        if (doorPoint && i === doorPoint.y && j === doorPoint.x) {
          const door = new Graphics()
            .rect(doorPoint.x * 100, doorPoint.y * 100, 100, 100)
            .fill("#d0d0d0");
          world.addChild(door);
        } else if (row[j] === 0) {
          const dungeonWall = new Graphics().rect(j * 100, i * 100, 100, 100).fill("#374050");
          world.addChild(dungeonWall);
        } else {
          const dungeonFloor = new Graphics().rect(j * 100, i * 100, 100, 100).fill("#1c2129");
          world.addChild(dungeonFloor);
        }
      }
    }
  }

  // Draw the dungeon map
  drawDungeon();

  const worldPosX = Math.floor(app.screen.width / 2 - spawnPoint.x * 100 - 50);
  const worldPosY = Math.floor(app.screen.height / 2 - spawnPoint.y * 100 - 50);

  world.position.set(worldPosX, worldPosY);

  app.stage.addChild(world);

  // Create hover effect for mouse
  const hover = new Graphics().rect(0, 0, 100, 100).fill("#272e38");

  hover.visible = false;
  hover.eventMode = "none";

  world.addChild(hover);

  app.stage.on("globalpointermove", (event) => {
    const hoverPosX = Math.floor((event.global.x - world.position.x) / 100);

    const hoverPosY = Math.floor((event.global.y - world.position.y) / 100);

    if (dungeonMap?.[hoverPosY]?.[hoverPosX] === 1) {
      hover.position.set(hoverPosX * 100, hoverPosY * 100);
      hover.visible = true;
    } else {
      hover.visible = false;
    }
  });

  // Create the palyer
  const playerPosX = Math.floor(app.screen.width / 2 - 25);
  const playerPosY = Math.floor(app.screen.height / 2 - 25);

  const player = new Graphics().rect(playerPosX, playerPosY, 50, 50).fill("#f7d873");

  app.stage.addChild(player);

  // Track mouse clicks and calculate the player path
  app.stage.eventMode = "static";

  let goalPosX = worldPosX;
  let goalPosY = worldPosY;

  let oldPosX = 0;
  let oldPosY = 0;

  let playerPath: Coordinates[] = [];

  let pathIndex = 1;

  let goal: Graphics;

  app.stage.onclick = (event) => {
    oldPosX = Math.floor((playerPosX + 25 - world.position.x) / 100);
    oldPosY = Math.floor((playerPosY + 25 - world.position.y) / 100);
    goalPosX = Math.floor((event.global.x - world.position.x) / 100);
    goalPosY = Math.floor((event.global.y - world.position.y) / 100);

    if (goal) {
      world.removeChild(goal);
    }

    const path = aStar({ x: oldPosX, y: oldPosY }, { x: goalPosX, y: goalPosY }, dungeonMap);
    if (path) {
      playerPath = path;
      pathIndex = 1;
      goal = new Graphics().rect(goalPosX * 100, goalPosY * 100, 100, 100).fill("#60cf6f");
    }
  };

  // Move the world to make the player follow the calculated path
  app.ticker.add(async (time) => {
    const currentX = Math.round((playerPosX + 25 - world.position.x - 50) / 100);

    const currentY = Math.round((playerPosY + 25 - world.position.y - 50) / 100);

    if (currentX === doorPoint.x && currentY === doorPoint.y) {
      app.destroy(true);
      await startGame();
      return;
    }

    if (goal) {
      world.addChild(goal);
    }
    if (pathIndex >= playerPath.length) {
      world.removeChild(goal);
      return;
    }

    // Calculate the maximum movement distance for this frame
    const speed = 10 * time.deltaTime;
    // Get the coordinates of the next step in the path
    const target = playerPath[pathIndex]!;

    // Calculate the world position needed to center the target tile under the player
    const targetWorldX = playerPosX + 25 - (target.x * 100 + 50);
    const targetWorldY = playerPosY + 25 - (target.y * 100 + 50);

    // Calculate the distance to the target using the Pythagorean theorem
    const distance = Math.sqrt(
      (targetWorldX - world.position.x) ** 2 + (targetWorldY - world.position.y) ** 2,
    );

    if (distance <= speed) {
      // Set the world to the target position if it is close enough
      world.position.set(targetWorldX, targetWorldY);
      pathIndex++;
    } else {
      const ratio = speed / distance;
      // Move the world towards the target position
      world.position.x += (targetWorldX - world.position.x) * ratio;
      world.position.y += (targetWorldY - world.position.y) * ratio;
    }
  });
}

startGame();
