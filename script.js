const TILE = {
  PATH: 0,
  WALL: 1,
  DINO: 2,
  PLAYER_START: 3,
  ENEMY_START: 4,
  ENTRANCE: 5,
  EXIT: 6,
  ENTRANCE2: 7,
  EXIT2: 8,
  RIVAL_START: 9
};

const levels = [
  {
    number: 1,
    name: "Tiny Triceratops Trail",
    enemySpeed: 800,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 7, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 2,
    name: "Raptor Ridge Run",
    enemySpeed: 700,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 8, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 3,
    name: "Stegosaurus Stomp",
    enemySpeed: 600,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 7, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 4,
    name: "T-Rex Treasure Maze",
    enemySpeed: 540,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 8, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 7, 1],
      [1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 5,
    name: "Brontosaurus Star Lab",
    enemySpeed: 480,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 8, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1, 7, 1],
      [1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 6,
    name: "Bonus: Crystal Caverns",
    enemySpeed: 440,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 1],
      [1, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 7,
    name: "Bonus: Volcano Dash",
    enemySpeed: 420,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 7, 1],
      [1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 8,
    name: "Bonus: Deep Sea Run",
    enemySpeed: 400,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 9,
    name: "Bonus: Rainbow Galaxy",
    enemySpeed: 380,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 10,
    name: "Bonus: The Mega Finale",
    enemySpeed: 360,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 8, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  }
];

const evolutionStages = [
  { name: "Hatchling", emoji: "🦕", chompRange: 1, enemySlowMs: 0, scoreBonus: 0, shieldCharges: 0 },
  { name: "Swift Claws", emoji: "🦖", chompRange: 1, enemySlowMs: 80, scoreBonus: 0, shieldCharges: 0 },
  { name: "Mega Bite", emoji: "🐲", chompRange: 2, enemySlowMs: 120, scoreBonus: 1, shieldCharges: 0 },
  { name: "Roar Guard", emoji: "🦎", chompRange: 2, enemySlowMs: 160, scoreBonus: 1, shieldCharges: 1 },
  { name: "Dino Legend", emoji: "🌟", chompRange: 3, enemySlowMs: 220, scoreBonus: 2, shieldCharges: 1 }
];

// Growth tiers: every N dinos eaten, the chomper grows bigger & stronger
// Each tier bumps visual scale and grants +1 chomp range (capped by evolution)
const GROWTH_THRESHOLDS = [3, 6, 10, 15]; // eat this many dinos → next tier

const state = {
  phase: "ready",
  currentLevelIndex: 0,
  evolutionIndex: 0,
  score: 0,
  lives: 3,
  maxLives: 4,
  playthrough: 0, // 0 = first run, increases each time you beat level 100
  superEndless: false, // true = Super Endless mode (infinite levels, extreme difficulty)
  superEndlessLevel: 0, // tracks level number in super endless mode
  speedMode: "normal", // speed selector: normal, slow, veryfast, always, veryslow
  map: [],
  dinosTotal: 0,
  dinosCollected: 0,
  growthLevel: 0,
  player: { row: 0, col: 0, startRow: 0, startCol: 0 },
  enemies: [], // array of robot chasers { row, col, startRow, startCol, active }
  rivals: [], // AI competitor chompers that also eat dinos
  rivalTimer: null,
  entrances: [{ row: 0, col: 0 }, { row: 0, col: 0 }],
  exits: [{ row: 0, col: 0 }, { row: 0, col: 0 }],
  enemyTimer: null,
  overlayAction: null,
  shieldCharges: 0,
  levelStartLives: 3,    // lives at level start — for star calc
  levelDamageTaken: 0,   // damage taken during current level
  maxComboThisLevel: 0,   // highest combo achieved this level
  _userInputPending: false // true after user touches a direction, cleared after 300ms
};

const ui = {
  grid: document.getElementById("grid"),
  score: document.getElementById("score"),
  lives: document.getElementById("lives"),
  dinosLeft: document.getElementById("dinos-left"),
  levelLabel: document.getElementById("level-label"),
  evolutionLabel: document.getElementById("evolution-label"),
  growthLabel: document.getElementById("growth-label"),
  progressFill: document.getElementById("progress-fill"),
  status: document.getElementById("status-message"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.getElementById("overlay-title"),
  overlayText: document.getElementById("overlay-text"),
  overlayAction: document.getElementById("overlay-action"),
  overlayStars: document.getElementById("overlay-stars"),
  overlayRestart: document.getElementById("overlay-restart"),
  overlaySuper: document.getElementById("overlay-super"),
  effectsLayer: document.getElementById("effects-layer"),
  startBtn: document.getElementById("start-btn"),
  pauseBtn: document.getElementById("pause-btn"),
  restartBtn: document.getElementById("restart-btn"),
  aiBtn: document.getElementById("ai-btn"),
  aiVsAiBtn: document.getElementById("ai-vs-ai-btn"),
  zapBtn: document.getElementById("zap-btn"),
  addChaserBtn: document.getElementById("add-chaser-btn"),
  removeChaserBtn: document.getElementById("remove-chaser-btn"),
  chaserCount: document.getElementById("chaser-count"),
  customizer: document.getElementById("customizer"),
  playerColor: document.getElementById("player-color"),
  playerSize: document.getElementById("player-size"),
  playerSizeVal: document.getElementById("player-size-val"),
  enemyColor: document.getElementById("enemy-color"),
  enemySize: document.getElementById("enemy-size"),
  enemySizeVal: document.getElementById("enemy-size-val"),
  dinoColor: document.getElementById("dino-color"),
  dinoSize: document.getElementById("dino-size"),
  dinoSizeVal: document.getElementById("dino-size-val"),
  customizeDone: document.getElementById("customize-done"),
  customizeReset: document.getElementById("customize-reset")
};

let audioContext = null;

function cloneLayout(layout) {
  return layout.map((row) => row.slice());
}

function currentLevel() {
  // Super Endless mode: generate infinite levels
  if (state.superEndless) {
    const key = "super_" + state.superEndlessLevel;
    if (!state._generatedCache) state._generatedCache = {};
    if (!state._generatedCache[key]) {
      state._generatedCache[key] = generateSuperEndlessLevel(state.superEndlessLevel);
    }
    return state._generatedCache[key];
  }
  // Levels 0-9 are hand-crafted; 10-99 are procedurally generated (cached)
  if (state.currentLevelIndex < levels.length) {
    return levels[state.currentLevelIndex];
  }
  // Cache generated levels so they don't change on every call
  if (!state._generatedCache) {
    state._generatedCache = {};
  }
  if (!state._generatedCache[state.currentLevelIndex]) {
    state._generatedCache[state.currentLevelIndex] = generateLevel(state.currentLevelIndex);
  }
  return state._generatedCache[state.currentLevelIndex];
}

// ============================================================
// PROCEDURAL LEVEL GENERATION — levels 11 through 100
// Each generated level gets progressively harder:
//   - faster robot chaser
//   - more walls
//   - more rival chompers (every 5 levels)
//   - bigger maps on milestone levels (25, 50, 75, 100)
// Difficulty also scales with the playthrough counter (replays)
// ============================================================

function generateLevel(index) {
  const levelNumber = index + 1; // 11..100
  const playthrough = state.playthrough || 0; // 0 on first run, 1+ on replays

  // Map size: milestone levels get bigger
  let rows = 16;
  let cols = 20;
  if (levelNumber >= 25) { rows = 18; cols = 22; }
  if (levelNumber >= 50) { rows = 20; cols = 24; }
  if (levelNumber >= 75) { rows = 22; cols = 26; }

  // Wall density increases with level number
  let wallChance = 0.08 + (levelNumber - 10) * 0.004;
  wallChance += playthrough * 0.02;
  wallChance = Math.min(wallChance, 0.22); // cap

  // Robot speed: faster on higher levels
  let enemySpeed = Math.max(800 - (levelNumber - 10) * 25 - playthrough * 50, 180);

  // Rival chompers: one every 5 levels, plus extra on replays
  let rivalCount = Math.floor((levelNumber - 10) / 5);
  rivalCount = Math.min(rivalCount + playthrough, 4);

  // Robot chasers: start with 1, add more on higher levels
  let robotCount = 1 + Math.floor((levelNumber - 11) / 6);
  robotCount = Math.min(robotCount + Math.floor(playthrough / 2), 5);

  // Build the layout
  const layout = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      // Border walls
      if (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) {
        row.push(1);
      } else {
        row.push(Math.random() < wallChance ? 1 : 0);
      }
    }
    layout.push(row);
  }

  // Ensure connectivity: carve horizontal & vertical corridors through walls
  // Horizontal corridor at middle row
  const midRow = Math.floor(rows / 2);
  for (let c = 1; c < cols - 1; c++) {
    if (Math.random() < 0.7) layout[midRow][c] = 0;
  }
  // Vertical corridor at middle col
  const midCol = Math.floor(cols / 2);
  for (let r = 1; r < rows - 1; r++) {
    if (Math.random() < 0.7) layout[r][midCol] = 0;
  }
  // Extra random corridors
  const extraCorridors = 2 + Math.floor(levelNumber / 20);
  for (let i = 0; i < extraCorridors; i++) {
    const cr = 1 + Math.floor(Math.random() * (rows - 2));
    for (let c = 1; c < cols - 1; c++) {
      if (Math.random() < 0.5) layout[cr][c] = 0;
    }
  }

  // Guarantee a clear L-shaped path from top-left to bottom-right
  // so the robot can always reach the player
  const pathRow = rows - 2;
  const pathCol = 1;
  // Clear a horizontal corridor along the bottom row
  for (let c = 1; c < cols - 1; c++) {
    layout[pathRow][c] = 0;
  }
  // Clear a vertical corridor along the left column
  for (let r = 1; r < rows - 1; r++) {
    layout[r][pathCol] = 0;
  }

  // Player start: top-left area
  layout[1][1] = 3;

  // Robot starts: first in bottom-right, more scattered around
  layout[rows - 2][cols - 2] = 4; // ENEMY_START
  // Additional robots on higher levels
  const robotCornerPositions = [
    [rows - 2, 2],          // bottom-left
    [1, cols - 2],          // top-right
    [Math.floor(rows / 2), cols - 2], // middle-right
    [Math.floor(rows / 2), 2],       // middle-left
  ];
  for (let i = 1; i < robotCount && i <= 4; i++) {
    const pos = robotCornerPositions[i - 1];
    if (layout[pos[0]][pos[1]] === 0) {
      layout[pos[0]][pos[1]] = 4; // ENEMY_START
    }
  }

  // Entrance (top-left) and exit (bottom-right)
  layout[1][2] = 5;
  layout[rows - 2][cols - 3] = 6;

  // Second entrance/exit on bigger maps
  if (rows >= 18) {
    layout[1][cols - 3] = 7;
    layout[rows - 2][2] = 8;
  }

  // Rival starts: scattered in the middle
  const rivalPositions = [];
  let placedRivals = 0;
  let attempts = 0;
  while (placedRivals < rivalCount && attempts < 100) {
    const rr = 2 + Math.floor(Math.random() * (rows - 4));
    const rc = 2 + Math.floor(Math.random() * (cols - 4));
    if (layout[rr][rc] === 0) {
      layout[rr][rc] = 9;
      rivalPositions.push({ row: rr, col: rc });
      placedRivals++;
    }
    attempts++;
  }

  // Place dinos: number scales with level
  const dinoCount = 8 + Math.floor(levelNumber / 3) + playthrough * 3;
  let placedDinos = 0;
  attempts = 0;
  while (placedDinos < dinoCount && attempts < 300) {
    const dr = 1 + Math.floor(Math.random() * (rows - 2));
    const dc = 1 + Math.floor(Math.random() * (cols - 2));
    if (layout[dr][dc] === 0) {
      layout[dr][dc] = 2;
      placedDinos++;
    }
    attempts++;
  }

  const names = [
    "Fossil Frenzy", "Cretaceous Chaos", "Jurassic Jungle", "Raptor Rampage",
    "Dino Dominion", "Prehistoric Panic", "Mesozoic Mayhem", "Tyranno Terror",
    "Stego Storm", "Ptero Peril", "Bronto Blitz", "Ankylo Assault",
    "Carno Craziness", "Mega Moss", "Volcano Venture", "Tar Pit Trouble",
    "Extinction Event", "Dawn of Dinos", "Stone Age Scramble", "Reptile Rush"
  ];
  const pickName = names[(levelNumber - 11) % names.length];

  return {
    number: levelNumber,
    name: `${pickName} ${levelNumber}`,
    enemySpeed: enemySpeed,
    layout: layout
  };
}

// SUPER ENDLESS MODE — infinite levels with extreme, ever-increasing difficulty
function generateSuperEndlessLevel(superLevel) {
  // superLevel starts at 1 and goes up forever
  const levelNumber = 100 + superLevel;
  const playthrough = state.playthrough || 1;

  // Maps get huge then cap
  let rows = 22;
  let cols = 26;
  if (superLevel >= 10) { rows = 24; cols = 28; }
  if (superLevel >= 25) { rows = 26; cols = 30; }

  // Dense walls
  let wallChance = 0.12 + superLevel * 0.005;
  wallChance = Math.min(wallChance, 0.30);

  // Very fast robots
  let enemySpeed = Math.max(300 - superLevel * 15 - playthrough * 30, 100);

  // Many rivals
  let rivalCount = Math.min(2 + Math.floor(superLevel / 3), 6);

  // Many robots
  let robotCount = Math.min(3 + Math.floor(superLevel / 4), 7);

  // Build layout
  const layout = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      if (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) {
        row.push(1);
      } else {
        row.push(Math.random() < wallChance ? 1 : 0);
      }
    }
    layout.push(row);
  }

  // Connectivity corridors
  const midRow = Math.floor(rows / 2);
  for (let c = 1; c < cols - 1; c++) {
    if (Math.random() < 0.8) layout[midRow][c] = 0;
  }
  const midCol = Math.floor(cols / 2);
  for (let r = 1; r < rows - 1; r++) {
    if (Math.random() < 0.8) layout[r][midCol] = 0;
  }
  for (let i = 0; i < 3 + Math.floor(superLevel / 10); i++) {
    const cr = 1 + Math.floor(Math.random() * (rows - 2));
    for (let c = 1; c < cols - 1; c++) {
      if (Math.random() < 0.6) layout[cr][c] = 0;
    }
  }
  // Bottom corridor + left corridor
  for (let c = 1; c < cols - 1; c++) layout[rows - 2][c] = 0;
  for (let r = 1; r < rows - 1; r++) layout[r][1] = 0;

  // Player start
  layout[1][1] = 3;

  // Robot starts
  layout[rows - 2][cols - 2] = 4;
  const robotCorners = [
    [rows - 2, 2], [1, cols - 2],
    [Math.floor(rows / 2), cols - 2], [Math.floor(rows / 2), 2],
    [2, Math.floor(cols / 2)], [rows - 3, Math.floor(cols / 2)]
  ];
  for (let i = 1; i < robotCount && i <= 6; i++) {
    const pos = robotCorners[i - 1];
    if (pos) layout[pos[0]][pos[1]] = 4;
  }

  // Entrances/exits
  layout[1][2] = 5;
  layout[rows - 2][cols - 3] = 6;
  layout[1][cols - 3] = 7;
  layout[rows - 2][2] = 8;

  // Rivals
  let placedRivals = 0;
  let attempts = 0;
  while (placedRivals < rivalCount && attempts < 100) {
    const rr = 2 + Math.floor(Math.random() * (rows - 4));
    const rc = 2 + Math.floor(Math.random() * (cols - 4));
    if (layout[rr][rc] === 0) {
      layout[rr][rc] = 9; // RIVAL_START
      placedRivals++;
    }
    attempts++;
  }

  // Dinos — lots
  const dinoCount = 12 + Math.floor(superLevel / 2) + playthrough * 3;
  let placedDinos = 0;
  attempts = 0;
  while (placedDinos < dinoCount && attempts < 300) {
    const dr = 1 + Math.floor(Math.random() * (rows - 2));
    const dc = 1 + Math.floor(Math.random() * (cols - 2));
    if (layout[dr][dc] === 0) {
      layout[dr][dc] = 2;
      placedDinos++;
    }
    attempts++;
  }

  const names = [
    "INFERNO", "NIGHTMARE", "CHAOS", "OBLIVION", "TEMPEST",
    "MAELSTROM", "CATACLYSM", "APOCALYPSE", "VORTEX", "PHANTOM",
    "ABYSS", "ETERNITY", "INFINITY", "COSMIC", "STELLAR",
    "GALACTIC", "QUANTUM", "SINGULARITY", "OVERRIDE", "TRANSCENDENT"
  ];
  const pickName = names[(superLevel - 1) % names.length];

  return {
    number: levelNumber,
    name: `SUPER ${pickName} ${levelNumber}`,
    enemySpeed: enemySpeed,
    layout: layout
  };
}

function currentEvolution() {
  return evolutionStages[state.evolutionIndex];
}

// How many growth tiers the chomper has reached this level (0 = smallest)
function currentGrowthTier() {
  let tier = 0;
  for (const threshold of GROWTH_THRESHOLDS) {
    if (state.dinosCollected >= threshold) {
      tier++;
    }
  }
  return Math.min(tier, GROWTH_THRESHOLDS.length);
}

// Chomp range = evolution base + growth bonus (capped)
function currentChompRange() {
  const base = currentEvolution().chompRange;
  return Math.min(base + currentGrowthTier(), 5);
}

// Apply growth tier as a CSS scale on the player cell + intensity class
function updateGrowthVisuals() {
  const tier = currentGrowthTier();
  const root = document.documentElement;
  // Visual scale: tier 0 = 1.0, tier 4 = 1.28
  root.style.setProperty("--growth-scale", String(1 + tier * 0.07));

  // Update body class so CSS can add "muscles" per tier
  document.body.classList.remove("growth-0", "growth-1", "growth-2", "growth-3", "growth-4");
  document.body.classList.add(`growth-${tier}`);
}

function resetRunState() {
  state.phase = "ready";
  state.currentLevelIndex = 0;
  state.evolutionIndex = 0;
  state.score = 0;
  state.lives = 3;
  state.playthrough = 0;
  state.superEndless = false;
  state.superEndlessLevel = 0;
  state._alwaysFasterAccel = 0;
  state._generatedCache = {}; // clear generated level cache
  state.shieldCharges = currentEvolution().shieldCharges;
  state.growthLevel = 0;
  updateGrowthVisuals();
  loadLevel(0);
  stopEnemyLoop();
  setStatus("Press Play to begin your dino adventure!");
  updateHud();
  drawGrid();
}

function loadLevel(levelIndex) {
  state.currentLevelIndex = levelIndex;
  const level = currentLevel();
  state.map = cloneLayout(level.layout);
  state.dinosTotal = 0;
  state.dinosCollected = 0;
  state.enemies = [];
  state.rivals = [];
  state.combo = 0;
  state.levelDamageTaken = 0;
  state.maxComboThisLevel = 0;
  state.levelStartLives = state.lives;
  // "Always faster" mode: accelerate each level
  if (state.speedMode === "always") {
    state._alwaysFasterAccel = Math.min(0.8, state._alwaysFasterAccel + 0.05);
  }

  for (let row = 0; row < state.map.length; row++) {
    for (let col = 0; col < state.map[row].length; col++) {
      const tile = state.map[row][col];
      if (tile === TILE.DINO) {
        state.dinosTotal++;
      }
      if (tile === TILE.PLAYER_START) {
        state.player.row = row;
        state.player.col = col;
        state.player.startRow = row;
        state.player.startCol = col;
        state.map[row][col] = TILE.PATH;
      }
      if (tile === TILE.ENEMY_START) {
        state.enemies.push({ row, col, startRow: row, startCol: col, active: true });
        state.map[row][col] = TILE.PATH;
      }
      if (tile === TILE.RIVAL_START) {
        state.rivals.push({ row, col, startRow: row, startCol: col });
        state.map[row][col] = TILE.PATH;
      }
      if (tile === TILE.ENTRANCE) {
        state.entrances[0].row = row;
        state.entrances[0].col = col;
      }
      if (tile === TILE.EXIT) {
        state.exits[0].row = row;
        state.exits[0].col = col;
      }
      if (tile === TILE.ENTRANCE2) {
        state.entrances[1].row = row;
        state.entrances[1].col = col;
      }
      if (tile === TILE.EXIT2) {
        state.exits[1].row = row;
        state.exits[1].col = col;
      }
    }
  }

  state.shieldCharges = currentEvolution().shieldCharges;
  state.growthLevel = 0;
  updateGrowthVisuals();
  updateChaserCount();
}

function setStatus(message) {
  ui.status.textContent = message;
}

function updateHud() {
  const level = currentLevel();
  const evo = currentEvolution();
  const livesHearts = "❤️".repeat(Math.max(0, state.lives));
  const tierNames = ["Tiny", "Bulky", "Beefy", "Mega", "Colossus"];
  const tier = currentGrowthTier();
  const muscleEmojis = ["", "💪", "💪💪", "💪💪💪", "🔥💪💪💪🔥"];

  ui.score.textContent = state.score;
  ui.lives.textContent = livesHearts || "💔";
  ui.dinosLeft.textContent = String(Math.max(0, state.dinosTotal - state.dinosCollected));
  const ptLabel = state.playthrough > 0 ? ` [Run ${state.playthrough + 1}]` : "";
  ui.levelLabel.textContent = `${level.number} · ${level.name}${ptLabel}`;
  ui.evolutionLabel.textContent = `${evo.emoji} ${evo.name}${state.shieldCharges ? ` · Shield ${state.shieldCharges}` : ""}`;

  // Growth indicator
  const growthEl = document.getElementById("growth-label");
  if (growthEl) {
    growthEl.textContent = `${muscleEmojis[tier] || ""} ${tierNames[tier]} (Range ${currentChompRange()})`;
  }

  const progress = state.dinosTotal === 0 ? 0 : Math.round((state.dinosCollected / state.dinosTotal) * 100);
  ui.progressFill.style.width = `${progress}%`;

  updateChaserCount();
}

function showOverlay(title, text, actionLabel, onAction, stars) {
  state.phase = state.phase === "playing" ? "paused" : state.phase;
  ui.overlayTitle.textContent = title;
  // Use innerHTML so \n line breaks render as <br>
  ui.overlayText.innerHTML = text.replace(/\n/g, "<br>");
  ui.overlayAction.textContent = actionLabel;
  state.overlayAction = onAction;

  // Show stars if provided (1–5), otherwise hide
  if (stars && stars > 0) {
    showStars(stars);
    // Show restart button on level-complete screens
    if (ui.overlayRestart) ui.overlayRestart.classList.remove("hidden");
  } else {
    ui.overlayStars.classList.add("hidden");
    if (ui.overlayRestart) ui.overlayRestart.classList.add("hidden");
  }
  // Hide super endless button by default (triggerReplay shows it explicitly)
  if (ui.overlaySuper) ui.overlaySuper.classList.add("hidden");

  ui.overlay.classList.remove("hidden");
  // Also ensure display is flex in case CSS hasn't loaded
  ui.overlay.style.display = "flex";
}

function hideOverlay() {
  ui.overlay.classList.add("hidden");
  ui.overlayStars.classList.add("hidden");
  if (ui.overlayRestart) ui.overlayRestart.classList.add("hidden");
  if (ui.overlaySuper) ui.overlaySuper.classList.add("hidden");
  stopFireworks();
  state.overlayAction = null;
}

// ============================================================
// STAR RATING SYSTEM — rates level performance from 1 to 5 stars
// ============================================================

// Calculate stars based on: lives lost, max combo, and whether shield was used
function calculateStars() {
  let stars = 3; // base: completed the level

  // Lives: no damage taken = +2, lost 1 life = +1, lost 2+ = +0
  if (state.levelDamageTaken === 0) {
    stars += 2;
  } else if (state.levelDamageTaken === 1) {
    stars += 1;
  }

  // Combo bonus: reached combo 3+ = +1, but cap at 5 total
  if (state.maxComboThisLevel >= 3) {
    stars = Math.min(5, stars + 1);
  }

  // Penalty: if lost all but 1 life, drop to 2 stars minimum
  if (state.lives <= 1 && state.maxLives > 2) {
    stars = Math.min(stars, 2);
  }

  return Math.max(1, Math.min(5, stars));
}

// Get a motivational message based on star rating
function getMotivationalMessage(stars) {
  const messages = {
    5: ["PERFECT! Flawless chomping! 🏆", "Outstanding! Not a scratch! Can you do it again? 💫", "Flawless victory! You're a dino legend! ⭐"],
    4: ["Great work! Almost perfect! 🌟", "Nice chomping! Just a tiny slip — go for 5 next! 💪", "Excellent! You're on fire! 🔥"],
    3: ["Good job! Move on to the next one and do better! 👍", "Solid run! Can you go faster next time? 🚀", "Nice work! Try to dodge more robots for more stars! 🎯"],
    2: ["You made it through! Keep practicing! 💪", "Tough one! You'll get it next time! 🛡️", "Phew, close call! Stay sharp on the next level! ⚡"],
    1: ["Survived by a thread! Hang in there! 🫠", "That was rough — but you made it! Try again! 🔧", "Whew! That was close. Keep going, you've got this! 🌈"]
  };
  const pool = messages[stars] || messages[3];
  return pool[Math.floor(Math.random() * pool.length)];
}

// Render stars in the overlay with staggered colourful pop animation
function showStars(count) {
  if (!ui.overlayStars) return;
  ui.overlayStars.innerHTML = "";
  ui.overlayStars.classList.remove("hidden", "shimmer");

  for (let i = 0; i < 5; i++) {
    const star = document.createElement("span");
    star.className = "star";
    if (i < count) {
      // Earned: each star gets its own colour class (c1–c5) + colour
      star.classList.add("c" + (i + 1));
      star.textContent = "★";
      // Staggered animation — each star pops in 180ms after the previous
      star.style.animationDelay = `${i * 180}ms`;
      // Defer adding the "earned" class so the animation plays
      setTimeout(() => star.classList.add("earned"), 10 + i * 180);
    } else {
      // Empty stars show as dim outlines
      star.classList.add("empty");
      star.textContent = "★";
    }
    ui.overlayStars.appendChild(star);
  }

  // After all stars have popped in, add a gentle rainbow shimmer + launch fireworks
  const totalDelay = 10 + count * 180 + 600;
  setTimeout(() => {
    if (ui.overlayStars && !ui.overlayStars.classList.contains("hidden")) {
      ui.overlayStars.classList.add("shimmer");
      // Launch fireworks — lots of bursts to fill the whole screen
      // Base count scales with stars (3–8), plus extra random bursts for a full-screen effect
      const burstCount = 5 + count + Math.floor(Math.random() * 3); // 8–16 bursts
      celebrateFireworks(burstCount);
    }
  }, totalDelay);
}

// ============================================================
// 3D FIREWORK SYSTEM — particles explode outward toward the viewer
// with z-depth scaling, gravity, trails, and a flash burst.
// ============================================================

const fw = {
  canvas: null,
  ctx: null,
  particles: [],
  rafId: null,
  active: false
};

function initFireworkCanvas() {
  if (fw.canvas) return;
  fw.canvas = document.getElementById("firework-canvas");
  if (!fw.canvas) return;
  fw.ctx = fw.canvas.getContext("2d");
}

function resizeFireworkCanvas() {
  if (!fw.canvas) return;
  fw.canvas.width = window.innerWidth;
  fw.canvas.height = window.innerHeight;
}

// Colour palette — vibrant, each with an RGB triplet for easy alpha
const fwColours = [
  [255, 71, 87],    // red
  [255, 165, 2],    // orange
  [46, 213, 115],   // green
  [30, 144, 255],   // blue
  [197, 108, 240],  // purple
  [255, 234, 0],    // gold
  [255, 107, 157],  // pink
  [0, 230, 230]     // cyan
];

// Launch one firework explosion at (x, y)
function launchFirework(x, y) {
  initFireworkCanvas();
  resizeFireworkCanvas();
  fw.canvas.classList.remove("hidden");

  // Each explosion uses one colour family for cohesion
  const rgb = fwColours[Math.floor(Math.random() * fwColours.length)];
  const numParticles = 60 + Math.floor(Math.random() * 25);

  for (let i = 0; i < numParticles; i++) {
    const angle = (Math.PI * 2 * i) / numParticles + (Math.random() - 0.5) * 0.4;
    const speed = 2.5 + Math.random() * 5;
    fw.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      z: 0,                          // depth: 0 = at screen, grows toward viewer
      vz: 0.02 + Math.random() * 0.08,
      r: rgb[0], g: rgb[1], b: rgb[2],
      life: 1.0,
      decay: 0.008 + Math.random() * 0.01,
      size: 1.5 + Math.random() * 2,
      trail: []
    });
  }

  // A quick bright flash at explosion centre
  for (let i = 0; i < 8; i++) {
    fw.particles.push({
      x, y,
      vx: 0, vy: 0,
      z: 0,
      vz: 0,
      r: 255, g: 255, b: 255,
      life: 0.5,
      decay: 0.06,
      size: 4 - i * 0.4,
      trail: [],
      isFlash: true
    });
  }

  if (!fw.active) {
    fw.active = true;
    fwLoop();
  }
}

// Launch a celebration sequence: multiple fireworks spread across the whole screen
function celebrateFireworks(count) {
  initFireworkCanvas();
  resizeFireworkCanvas();

  const w = window.innerWidth;
  const h = window.innerHeight;
  const points = [];

  // First burst: centre
  points.push({ x: w / 2, y: h / 2 });

  // Remaining bursts: spread across the ENTIRE screen
  for (let i = 1; i < count; i++) {
    points.push({
      x: w * (0.08 + Math.random() * 0.84),  // left edge to right edge
      y: h * (0.1 + Math.random() * 0.6)       // top to lower-mid
    });
  }

  // Stagger bursts — faster intervals for a rapid-fire finale feel
  points.forEach((pt, i) => {
    setTimeout(() => launchFirework(pt.x, pt.y), i * 120);
  });
}

function fwLoop() {
  if (!fw.ctx || !fw.canvas) return;
  const w = fw.canvas.width;
  const h = fw.canvas.height;

  // Clear fully each frame — no smudge trails
  fw.ctx.clearRect(0, 0, w, h);

  // Use "lighter" composite so colours additively blend (real glow, no mud)
  fw.ctx.globalCompositeOperation = "lighter";

  for (let i = fw.particles.length - 1; i >= 0; i--) {
    const p = fw.particles[i];

    // Save trail point
    p.trail.push({ x: p.x, y: p.y, z: p.z });
    if (p.trail.length > 6) p.trail.shift();

    // Update physics
    p.x += p.vx;
    p.y += p.vy;
    p.z += p.vz;

    // Gravity — slight, increases with closeness
    p.vy += 0.08 + p.z * 0.02;
    // Drag
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.vz *= 0.96;

    if (p.z < 0) p.z = 0;

    // 3D scale: closer = slightly bigger (gentle, not aggressive)
    const scale = 1 + p.z * 0.25;
    const size = p.size * scale;

    // Alpha fades with life
    const alpha = p.life;

    // --- Draw trail (thin, fading) ---
    if (p.trail.length > 1 && !p.isFlash) {
      for (let t = 0; t < p.trail.length - 1; t++) {
        const tp = p.trail[t];
        const tAlpha = alpha * (t / p.trail.length) * 0.3;
        const tSize = size * (t / p.trail.length) * 0.6;
        fw.ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${tAlpha})`;
        fw.ctx.beginPath();
        fw.ctx.arc(tp.x, tp.y, tSize, 0, Math.PI * 2);
        fw.ctx.fill();
      }
    }

    // --- Draw particle: single soft glow circle ---
    // One outer glow
    fw.ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha * 0.15})`;
    fw.ctx.beginPath();
    fw.ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
    fw.ctx.fill();

    // One mid glow
    fw.ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha * 0.35})`;
    fw.ctx.beginPath();
    fw.ctx.arc(p.x, p.y, size * 1.5, 0, Math.PI * 2);
    fw.ctx.fill();

    // Bright core
    fw.ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha})`;
    fw.ctx.beginPath();
    fw.ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
    fw.ctx.fill();

    // White hot center only when very close to viewer
    if (p.z > 0.3) {
      fw.ctx.fillStyle = `rgba(255,255,255,${alpha * 0.5})`;
      fw.ctx.beginPath();
      fw.ctx.arc(p.x, p.y, size * 0.4, 0, Math.PI * 2);
      fw.ctx.fill();
    }

    // Decay
    p.life -= p.decay;

    // Remove dead or off-screen
    if (p.life <= 0 || p.x < -30 || p.x > w + 30 || p.y > h + 30) {
      fw.particles.splice(i, 1);
    }
  }

  // Reset composite
  fw.ctx.globalCompositeOperation = "source-over";

  // Continue or stop
  if (fw.particles.length > 0) {
    fw.rafId = requestAnimationFrame(fwLoop);
  } else {
    fw.active = false;
    fw.ctx.clearRect(0, 0, w, h);
    fw.canvas.classList.add("hidden");
  }
}

// Stop & clear fireworks (used when overlay is dismissed)
function stopFireworks() {
  fw.particles = [];
  fw.active = false;
  if (fw.rafId) cancelAnimationFrame(fw.rafId);
  if (fw.ctx && fw.canvas) {
    fw.ctx.clearRect(0, 0, fw.canvas.width, fw.canvas.height);
  }
  if (fw.canvas) fw.canvas.classList.add("hidden");
}

// Sprite overlay system — player, enemies, and rivals are rendered as
// absolutely-positioned sprites that slide smoothly between cells via CSS transitions.
// The static grid (walls, paths, dinos, portals) is only rebuilt on level load.
state._cellMap = []; // 2D array of cell element references
state._spriteLayer = null;
state._playerSprite = null;
state._enemySprites = []; // array of sprite elements, indexed by enemy array
state._rivalSprites = [];

function buildGrid() {
  ui.grid.innerHTML = "";

  // Create sprite layer (absolutely positioned over the grid)
  state._spriteLayer = document.createElement("div");
  state._spriteLayer.className = "sprite-layer";

  state._cellMap = [];
  state._enemySprites = [];
  state._rivalSprites = [];

  for (let row = 0; row < state.map.length; row++) {
    const rowEl = document.createElement("div");
    rowEl.className = "row";
    const cellRow = [];

    for (let col = 0; col < state.map[row].length; col++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      const tile = state.map[row][col];

      if (tile === TILE.WALL) {
        cell.classList.add("wall");
      } else if (tile === TILE.DINO) {
        const dinoColors = ["dino-blue", "dino-purple", "dino-teal", "dino-pink",
          "dino-cyan", "dino-violet", "dino-mint", "dino-coral",
          "dino-sky", "dino-lavender"];
        const colorIdx = (row * 7 + col * 13) % dinoColors.length;
        cell.classList.add("dino", dinoColors[colorIdx]);
        cell.textContent = "🦕";
      } else if (tile === TILE.ENTRANCE) {
        cell.classList.add("entrance");
        cell.textContent = "🚪";
      } else if (tile === TILE.EXIT) {
        cell.classList.add("exit");
        cell.textContent = "🌀";
      } else if (tile === TILE.ENTRANCE2) {
        cell.classList.add("entrance2");
        cell.textContent = "🏰";
      } else if (tile === TILE.EXIT2) {
        cell.classList.add("exit2");
        cell.textContent = "⭐";
      } else {
        cell.classList.add("path");
      }

      rowEl.appendChild(cell);
      cellRow.push(cell);
    }

    ui.grid.appendChild(rowEl);
    state._cellMap.push(cellRow);
  }

  // Append sprite layer into the grid container
  ui.grid.appendChild(state._spriteLayer);

  // Create persistent sprites for player, enemies, and rivals
  state._playerSprite = document.createElement("div");
  state._playerSprite.className = "sprite sprite-player";
  state._playerSprite.innerHTML = '<div class="player"></div>';
  state._spriteLayer.appendChild(state._playerSprite);

  // Enemy sprites
  for (let i = 0; i < state.enemies.length; i++) {
    const sp = document.createElement("div");
    sp.className = "sprite sprite-enemy";
    sp.textContent = "🤖";
    state._spriteLayer.appendChild(sp);
    state._enemySprites.push(sp);
  }

  // Rival sprites
  for (let i = 0; i < state.rivals.length; i++) {
    const sp = document.createElement("div");
    sp.className = "sprite sprite-rival";
    sp.textContent = "🦖";
    state._spriteLayer.appendChild(sp);
    state._rivalSprites.push(sp);
  }

  updateSprites();
}

// Update sprite positions — called on every move, uses CSS transitions for smooth sliding
function updateSprites() {
  const tile = getTileSize();
  const rows = state.map.length;
  const cols = state.map[0] ? state.map[0].length : 0;

  // Size the sprite layer to match the grid
  if (state._spriteLayer) {
    state._spriteLayer.style.width = `${cols * tile}px`;
    state._spriteLayer.style.height = `${rows * tile}px`;
  }

  // Player sprite
  if (state._playerSprite) {
    state._playerSprite.style.transform =
      `translate(${state.player.col * tile}px, ${state.player.row * tile}px)`;
  }

  // Enemy sprites — ensure we have enough
  while (state._enemySprites.length < state.enemies.length) {
    const sp = document.createElement("div");
    sp.className = "sprite sprite-enemy";
    sp.textContent = "🤖";
    state._spriteLayer.appendChild(sp);
    state._enemySprites.push(sp);
  }
  for (let i = 0; i < state._enemySprites.length; i++) {
    const sp = state._enemySprites[i];
    const enemy = state.enemies[i];
    if (enemy && enemy.active) {
      sp.style.display = "";
      sp.style.transform = `translate(${enemy.col * tile}px, ${enemy.row * tile}px)`;
    } else {
      sp.style.display = "none";
    }
  }

  // Rival sprites — ensure we have enough
  while (state._rivalSprites.length < state.rivals.length) {
    const sp = document.createElement("div");
    sp.className = "sprite sprite-rival";
    sp.textContent = "🦖";
    state._spriteLayer.appendChild(sp);
    state._rivalSprites.push(sp);
  }
  for (let i = 0; i < state._rivalSprites.length; i++) {
    const sp = state._rivalSprites[i];
    const rival = state.rivals[i];
    if (rival) {
      sp.style.display = "";
      sp.style.transform = `translate(${rival.col * tile}px, ${rival.row * tile}px)`;
    } else {
      sp.style.display = "none";
    }
  }
}

// Read the current tile size from CSS (accounts for responsive breakpoints)
function getTileSize() {
  const tile = getComputedStyle(document.documentElement)
    .getPropertyValue("--tile")
    .trim();
  return parseInt(tile, 10) || 46;
}

// Instantly teleport sprites without CSS transition (used for damage resets, level loads)
function teleportSprites() {
  const layer = state._spriteLayer;
  if (!layer) {
    updateSprites();
    return;
  }
  layer.classList.add("no-transition");
  updateSprites();
  // Force reflow then remove the class so transitions work again next frame
  void layer.offsetWidth;
  requestAnimationFrame(() => {
    layer.classList.remove("no-transition");
  });
}

// Full rebuild — used on level load / structural changes
function drawGrid() {
  buildGrid();
}

// Lightweight update — just move sprites (called on moves, enemy ticks, zaps)
function refreshGrid() {
  if (!state._cellMap.length) {
    buildGrid();
    return;
  }

  // Update dino cells (they may have been eaten since last build)
  for (let row = 0; row < state.map.length; row++) {
    for (let col = 0; col < state.map[row].length; col++) {
      const cell = state._cellMap[row][col];
      const tile = state.map[row][col];

      // If a dino was eaten, the tile is now PATH — update the cell
      if (cell.classList.contains("dino") && tile !== TILE.DINO) {
        cell.className = "cell path";
        cell.textContent = "";
      }
    }
  }

  updateSprites();
}

function stopEnemyLoop() {
  if (state.enemyTimer) {
    clearInterval(state.enemyTimer);
    state.enemyTimer = null;
  }
  if (state.rivalTimer) {
    clearInterval(state.rivalTimer);
    state.rivalTimer = null;
  }
}

// Speed multiplier based on the selected speed mode
function speedMultiplier() {
  switch (state.speedMode) {
    case "slow":      return 1.5;   // 50% slower
    case "veryslow":  return 2.5;   // 150% slower
    case "veryfast":  return 0.6;   // 40% faster
    case "always":    return 0.5;   // double speed, and keeps accelerating
    default:          return 1.0;   // normal
  }
}

// For "always faster" mode — tracks cumulative acceleration across the run
state._alwaysFasterAccel = 0;

function startEnemyLoop() {
  stopEnemyLoop();

  if (state.phase !== "playing") {
    return;
  }

  const evo = currentEvolution();
  const level = currentLevel();
  const speedByProgress = Math.max(level.enemySpeed - state.dinosCollected * 20, 260);
  let interval = speedByProgress + evo.enemySlowMs;

  // Apply speed mode
  const mult = speedMultiplier();
  interval = Math.round(interval * mult);

  // "Always faster" mode: cumulative acceleration — gets faster every level
  if (state.speedMode === "always") {
    interval = Math.round(interval * (1 - state._alwaysFasterAccel));
    interval = Math.max(interval, 50); // hard cap
  }

  state.enemyTimer = setInterval(moveEnemy, interval);

  // Rival chompers move slightly slower than the robot chaser
  if (state.rivals.length > 0) {
    const rivalInterval = Math.max(Math.round(interval * 1.4), 200);
    state.rivalTimer = setInterval(moveRivals, rivalInterval);
  }
}

// Move all rival chompers — they seek dinos using BFS
function moveRivals() {
  if (state.phase !== "playing") {
    return;
  }

  for (const rival of state.rivals) {
    const move = findRivalBestMove(rival);
    if (move) {
      rival.row = move.row;
      rival.col = move.col;

      // Rival eats dino if it steps on one
      if (state.map[rival.row][rival.col] === TILE.DINO) {
        state.map[rival.row][rival.col] = TILE.PATH;
        state.dinosCollected++;
        spawnSparks(rival.row, rival.col, "chomp", 5);
        addScore(0); // update HUD (no score for rival eating)
      }
    }
  }

  refreshGrid();
  updateHud();
  completeLevelIfNeeded();
}

// BFS: find nearest dino for a rival, return the next step
function findRivalBestMove(rival) {
  const startR = rival.row;
  const startC = rival.col;
  const pr = state.player.row;
  const pc = state.player.col;

  const directions = [
    { dr: -1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: 1 }
  ];

  const queue = [{ row: startR, col: startC, nextRow: null, nextCol: null }];
  const visited = new Set([`${startR},${startC}`]);

  while (queue.length > 0) {
    const current = queue.shift();

    if (state.map[current.row][current.col] === TILE.DINO) {
      if (current.nextRow === null) {
        return null; // already standing on a dino? shouldn't happen
      }
      return { row: current.nextRow, col: current.nextCol };
    }

    for (const dir of directions) {
      const nr = current.row + dir.dr;
      const nc = current.col + dir.dc;
      const key = `${nr},${nc}`;

      if (visited.has(key) || !isInside(nr, nc)) {
        continue;
      }
      if (state.map[nr][nc] === TILE.WALL) {
        continue;
      }
      // Rivals avoid all robot chasers
      let blockedByEnemy = false;
      for (const enemy of state.enemies) {
        if (enemy.active && enemy.row === nr && enemy.col === nc) {
          blockedByEnemy = true;
          break;
        }
      }
      if (blockedByEnemy) {
        continue;
      }
      // Rivals avoid the player
      if (nr === pr && nc === pc) {
        continue;
      }
      // Rivals avoid each other
      let blockedByRival = false;
      for (const other of state.rivals) {
        if (other !== rival && other.row === nr && other.col === nc) {
          blockedByRival = true;
          break;
        }
      }
      if (blockedByRival) {
        continue;
      }

      visited.add(key);
      const nextRow = current.nextRow === null ? nr : current.nextRow;
      const nextCol = current.nextCol === null ? nc : current.nextCol;
      queue.push({ row: nr, col: nc, nextRow, nextCol });
    }
  }

  return null; // no dino reachable — rival stays put
}

function isInside(row, col) {
  return row >= 0 && row < state.map.length && col >= 0 && col < state.map[0].length;
}

function isBlocked(row, col) {
  if (!isInside(row, col)) {
    return true;
  }
  return state.map[row][col] === TILE.WALL;
}

function addScore(points) {
  state.score += points;
  updateHud();
}

function collectDino(row, col) {
  if (!isInside(row, col) || state.map[row][col] !== TILE.DINO) {
    return false;
  }

  state.map[row][col] = TILE.PATH;
  state.dinosCollected++;

  // Check if the chomper just grew a tier
  const prevTier = state.growthLevel;
  const newTier = currentGrowthTier();
  state.growthLevel = newTier;
  updateGrowthVisuals();

  const gain = 1 + currentEvolution().scoreBonus + Math.floor(state.combo / 2);
  addScore(gain);
  spawnSparks(row, col, "chomp", 7);
  spawnChompRipple(row, col);
  bumpCombo();

  if (newTier > prevTier) {
    // Growth burst! Chomper just got bigger & stronger
    spawnSparks(state.player.row, state.player.col, "explosion", 16);
    playSound("grow");
    const tierName = ["Tiny", "Bulky", "Beefy", "Mega", "Colossus"][newTier];
    setStatus(`💪 GROWTH! You're now ${tierName}! Chomp range increased!`);
  } else {
    playSound("chomp");
  }

  startEnemyLoop();
  return true;
}

function maybeUseShield() {
  if (state.shieldCharges <= 0) {
    return false;
  }

  state.shieldCharges--;
  setStatus("🛡️ Roar Guard saved you from damage!");
  updateHud();
  playSound("shield");
  return true;
}

// Stun: chomper gets dizzy and can't move briefly after getting caught
let stunTimer = null;

function stunPlayer(durationMs) {
  document.body.classList.add("stunned");
  if (stunTimer) {
    clearTimeout(stunTimer);
  }
  stunTimer = setTimeout(() => {
    document.body.classList.remove("stunned");
    stunTimer = null;
  }, durationMs);
}

function isStunned() {
  return document.body.classList.contains("stunned");
}

function damagePlayer(message) {
  if (state.phase !== "playing") {
    return;
  }

  if (maybeUseShield()) {
    return;
  }

  state.lives--;
  state.levelDamageTaken++;
  spawnSparks(state.player.row, state.player.col, "damage", 10);
  playSound("hit");
  screenShake(true); // hard shake on damage
  state.combo = 0; // reset combo on damage

  if (state.lives <= 0) {
    state.lives = 0;
    updateHud();
    endGame(false);
    return;
  }

  // Don't wipe ALL growth — just drop one tier (knocked down a step)
  state.growthLevel = Math.max(0, state.growthLevel - 1);
  updateGrowthVisuals();

  // Brief dizzy stun: chomper can't move for ~1s, wobbles in place
  stunPlayer(900);

  state.player.row = state.player.startRow;
  state.player.col = state.player.startCol;
  // Reset all enemies to start positions
  for (const enemy of state.enemies) {
    enemy.row = enemy.startRow;
    enemy.col = enemy.startCol;
  }
  // Reset rivals to start positions too
  for (const rival of state.rivals) {
    rival.row = rival.startRow;
    rival.col = rival.startCol;
  }
  setStatus(`${message} You dropped a growth tier — eat more dinos to bulk back up!`);
  updateHud();
  // Instant teleport on damage reset (no slide)
  teleportSprites();
}

function completeLevelIfNeeded() {
  if (state.dinosCollected < state.dinosTotal || state.phase !== "playing") {
    return;
  }

  stopEnemyLoop();
  playSound("level");
  spawnSparks(state.player.row, state.player.col, "celebrate", 18);

  // SUPER ENDLESS MODE — never ends, keep going forever
  if (state.superEndless) {
    state.phase = "transition";
    const stars = calculateStars();
    const motivation = getMotivationalMessage(stars);
    const prevSuper = state.superEndlessLevel;
    state.superEndlessLevel++;
    state.lives = Math.min(state.maxLives, state.lives + 1);

    showOverlay(
      `🔥 Super Level ${prevSuper} Complete!`,
      `You cleared SUPER level ${prevSuper}! Next: SUPER level ${state.superEndlessLevel} — even harder!\n\n${motivation}`,
      `Go to Super Level ${state.superEndlessLevel}`,
      () => {
        hideOverlay();
        state.phase = "playing";
        loadLevel(0); // currentLevel() will use superEndlessLevel
        updateHud();
        drawGrid();
        setStatus(`SUPER ENDLESS Level ${state.superEndlessLevel}! Keep chomping!`);
        startEnemyLoop();
        showLevelBanner(`SUPER ${state.superEndlessLevel}`);
        startMusic();
        if (AI.active) aiTick();
      },
      stars
    );

    if (AI.active) {
      setTimeout(() => {
        if (AI.active && state.phase === "transition") handleOverlayAction();
      }, 300);
    }
    updateHud();
    return;
  }

  const nextLevelIndex = state.currentLevelIndex + 1;
  const MAX_LEVEL = 100; // level 100 = index 99

  // Beat level 100 → replay loop with higher difficulty
  if (nextLevelIndex >= MAX_LEVEL) {
    triggerReplay();
    return;
  }

  state.phase = "transition";
  const previousEvolution = currentEvolution().name;
  if (state.evolutionIndex < evolutionStages.length - 1) {
    state.evolutionIndex++;
  }

  const evolved = currentEvolution().name;
  state.lives = Math.min(state.maxLives, state.lives + 1);

  // "Exchange places" — if rivals were present, note the role swap
  const hadRivals = state.rivals.length > 0;
  const exchangeMsg = hadRivals
    ? " 🔄 You exchanged places with the rival chompers — new positions next level!"
    : "";

  // Special messages for milestone transitions
  const isBonusTransition = nextLevelIndex === 5;
  const isProceduralStart = nextLevelIndex === levels.length; // first generated level
  // Get next level info (cached for generated levels)
  const savedIdx = state.currentLevelIndex;
  state.currentLevelIndex = nextLevelIndex;
  const nextLevel = currentLevel();
  state.currentLevelIndex = savedIdx;

  // Calculate star rating and motivational message
  const stars = calculateStars();
  const motivation = getMotivationalMessage(stars);

  let transitionTitle;
  let transitionText;
  if (isBonusTransition) {
    transitionTitle = `Level 5 Complete! Bonus levels unlocked! 🌟`;
    transitionText = `You beat the main game! Now try 5 BONUS levels — bigger, faster, wilder! You evolved to ${evolved}! Chomp range: ${currentEvolution().chompRange}.${exchangeMsg}\n\n${motivation}`;
  } else if (isProceduralStart) {
    transitionTitle = `Level ${currentLevel().number} Complete! 🎉 Infinite Mode!`;
    transitionText = `You cleared all hand-crafted levels! Now entering INFINITE MODE — levels keep going all the way to 100! Each level is randomly generated and harder than the last. You evolved to ${evolved}!${exchangeMsg}\n\n${motivation}`;
  } else {
    transitionTitle = `Level ${currentLevel().number} Complete! 🎉`;
    transitionText = `You evolved from ${previousEvolution} to ${evolved}! New chomp range: ${currentEvolution().chompRange}.${exchangeMsg}\n\n${motivation}`;
  }

  showOverlay(
    transitionTitle,
    transitionText,
    `Go to Level ${nextLevel.number}`,
    () => {
      hideOverlay();
      state.phase = "playing";
      loadLevel(nextLevelIndex);
      updateHud();
      drawGrid();
      setStatus("Awesome! New level, new powers. Keep chomping!");
      startEnemyLoop();
      showLevelBanner(nextLevel.name);
      startMusic();
      // If AI was playing, resume it on the new level
      if (AI.active) {
        aiTick();
      }
    },
    stars
  );

  // AI auto-advances through level transition overlays
  if (AI.active) {
    setTimeout(() => {
      if (AI.active && state.phase === "transition") {
        handleOverlayAction();
      }
    }, 300);
  }

  updateHud();
}

// Replay loop — after beating level 100, restart from level 1 with higher difficulty
function triggerReplay() {
  stopEnemyLoop();
  playSound("win");
  spawnSparks(state.player.row, state.player.col, "celebrate", 30);

  state.playthrough++;
  const pt = state.playthrough;

  showOverlay(
    `🏆 LEVEL 100 CONQUERED! Playthrough ${pt + 1}!`,
    `Liam, you beat ALL 100 levels! You're a true Dino Legend! Score: ${state.score}. Ready for an even HARDER run? Playthrough ${pt + 1} starts now — everything is faster and tougher!\n\nPERFECT! Flawless chomping! 🏆`,
    `Start Playthrough ${pt + 1}`,
    () => {
      hideOverlay();
      // Keep score, but restart from level 1 with higher difficulty
      state.currentLevelIndex = 0;
      state._generatedCache = {}; // clear generated level cache for new playthrough
      state.lives = Math.min(state.maxLives, state.lives + 1);
      state.phase = "playing";
      loadLevel(0);
      updateHud();
      drawGrid();
      setStatus(`Playthrough ${pt + 1}! Everything is harder now. Good luck!`);
      startEnemyLoop();
      showLevelBanner(`Run ${pt + 1}!`);
      startMusic();
      if (AI.active) {
        aiTick();
      }
    },
    5 // Always 5 stars for beating level 100!
  );

  // Show the Super Endless button on the replay overlay
  if (ui.overlaySuper) ui.overlaySuper.classList.remove("hidden");

  // Wire up the Super Endless button
  if (ui.overlaySuper) {
    ui.overlaySuper.onclick = () => {
      hideOverlay();
      state.superEndless = true;
      state.superEndlessLevel = 1;
      state._generatedCache = {};
      state.lives = Math.min(state.maxLives, state.lives + 1);
      state.phase = "playing";
      loadLevel(0);
      updateHud();
      drawGrid();
      setStatus("🔥 SUPER ENDLESS MODE! Infinite levels, extreme difficulty! Good luck!");
      startEnemyLoop();
      showLevelBanner("SUPER ENDLESS!");
      startMusic();
      if (AI.active) aiTick();
    };
  }

  // Show the customizer after conquering level 100
  ui.customizer.classList.remove("hidden");

  // AI auto-advances through the replay overlay
  if (AI.active) {
    setTimeout(() => {
      if (AI.active && state.phase !== "playing") {
        handleOverlayAction();
      }
    }, 500);
  }

  updateHud();
}

function endGame(victory) {
  stopEnemyLoop();
  stopMusic();
  aiStop();
  state.phase = "gameover";

  setStatus("Game over. You're brave — try again!");
  showOverlay(
    "Game Over 💥",
    `No worries! You reached level ${state.currentLevelIndex + 1} with a score of ${state.score}. Hit restart and try again!`,
    "Try Again",
    () => {
      hideOverlay();
      resetRunState();
      startPlaying();
    }
  );
  playSound("gameover");
}

function startPlaying() {
  hideOverlay();

  if (state.phase === "playing") {
    return;
  }

  if (state.phase === "victory" || state.phase === "gameover") {
    resetRunState();
  }

  state.phase = "playing";
  setStatus("Chomp all dinos to evolve!");
  updateHud();
  drawGrid();
  startEnemyLoop();
  showLevelBanner(currentLevel().name);
  startMusic();
}

function togglePause() {
  if (state.phase === "playing") {
    state.phase = "paused";
    stopEnemyLoop();
    stopMusic();
    if (AI.active) {
      aiStop();
      setStatus("🧠 AI paused. Click AI Play to resume.");
    } else {
      setStatus("Paused. Press P or Play to continue.");
    }
    return;
  }

  if (state.phase === "paused") {
    state.phase = "playing";
    setStatus("Back in action!");
    startEnemyLoop();
    startMusic();
  }
}

function attemptMove(direction) {
  if (state.phase !== "playing") {
    return;
  }

  if (isStunned()) {
    setStatus("😵 Dizzy! You can't move yet — shake it off!");
    return;
  }

  const delta = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1]
  }[direction];

  if (!delta) {
    return;
  }

  const targetRow = state.player.row + delta[0];
  const targetCol = state.player.col + delta[1];

  if (isBlocked(targetRow, targetCol)) {
    setStatus("Bump! Can't go that way.");
    playSound("blip");
    return;
  }

  // Can't walk onto a rival chomper
  for (const rival of state.rivals) {
    if (rival.row === targetRow && rival.col === targetCol) {
      setStatus("Bump! A rival chomper is in the way!");
      playSound("blip");
      return;
    }
  }

  // Can't walk onto a robot chaser — it blocks the path like a wall
  for (const enemy of state.enemies) {
    if (enemy.active && enemy.row === targetRow && enemy.col === targetCol) {
      setStatus("Bump! A robot is in the way! Zap it instead!");
      playSound("blip");
      return;
    }
  }

  state.player.row = targetRow;
  state.player.col = targetCol;

  // Step on an exit → teleport to the opposite entrance
  for (let i = 0; i < state.exits.length; i++) {
    if (targetRow === state.exits[i].row && targetCol === state.exits[i].col) {
      const dest = state.entrances[(i + 1) % state.entrances.length];
      // Safety: never warp into a wall — fall back to the matching entrance
      const finalDest = isBlocked(dest.row, dest.col) ? state.entrances[i] : dest;
      // Implosion: chomper gets sucked INTO the exit portal (tight, fast inward pull)
      spawnSparks(targetRow, targetCol, "implosion", 16);
      spawnBoomRing(targetRow, targetCol, "blue");
      state.player.row = finalDest.row;
      state.player.col = finalDest.col;
      // Big explosion: chomper bursts OUT of the entrance portal (huge, dramatic)
      spawnSparks(finalDest.row, finalDest.col, "explosion", 24);
      spawnBoomRing(finalDest.row, finalDest.col, "gold");
      setStatus("Warp! You zoomed across the map!");
      playSound("warp");
      teleportSprites();
      updateHud();
      return;
    }
  }

  const gotDino = collectDino(targetRow, targetCol);
  if (gotDino) {
    setStatus("Yum! Nice chomp!");
  }

  // Check collision with any active enemy
  for (const enemy of state.enemies) {
    if (enemy.active && state.player.row === enemy.row && state.player.col === enemy.col) {
      damagePlayer("Ouch! The dino-bot caught you.");
      break;
    }
  }

  refreshGrid();
  updateHud();
  completeLevelIfNeeded();
}

function doChomp() {
  if (state.phase !== "playing") {
    return;
  }

  if (isStunned()) {
    setStatus("😵 Too dizzy to chomp! Wait a sec...");
    return;
  }

  const range = currentChompRange();
  let chomped = 0;

  for (let row = state.player.row - range; row <= state.player.row + range; row++) {
    for (let col = state.player.col - range; col <= state.player.col + range; col++) {
      const distance = Math.abs(row - state.player.row) + Math.abs(col - state.player.col);
      if (distance > range) {
        continue;
      }

      if (collectDino(row, col)) {
        chomped++;
      }
    }
  }

  if (chomped > 0) {
    setStatus(`CHOMP! You grabbed ${chomped} dino${chomped > 1 ? "s" : ""}!`);
  } else {
    setStatus("No dinos in range. Move closer then CHOMP!");
    playSound("blip");
  }

  refreshGrid();
  updateHud();
  completeLevelIfNeeded();
}

// Add a new robot chaser at a random open position
function addChaser() {
  if (state.phase !== "playing") {
    setStatus("Start the game first!");
    return;
  }
  const activeCount = state.enemies.filter((e) => e.active).length;
  if (activeCount >= 10) {
    setStatus("Max 10 chasers at once! That's plenty of robots!");
    return;
  }

  // Find a random open tile far from the player
  const rows = state.map.length;
  const cols = state.map[0].length;
  let placed = false;
  for (let i = 0; i < 100 && !placed; i++) {
    const r = 1 + Math.floor(Math.random() * (rows - 2));
    const c = 1 + Math.floor(Math.random() * (cols - 2));
    if (state.map[r][c] === TILE.PATH) {
      // Make sure it's not on the player or another enemy
      if (r === state.player.row && c === state.player.col) continue;
      let onEnemy = false;
      for (const e of state.enemies) {
        if (e.active && e.row === r && e.col === c) { onEnemy = true; break; }
      }
      if (onEnemy) continue;

      // Reuse an inactive enemy slot if available, otherwise add new
      let enemy = state.enemies.find((e) => !e.active);
      if (enemy) {
        enemy.row = r;
        enemy.col = c;
        enemy.startRow = r;
        enemy.startCol = c;
        enemy.active = true;
      } else {
        state.enemies.push({ row: r, col: c, startRow: r, startCol: c, active: true });
      }
      placed = true;
      spawnSparks(r, c, "explosion", 12);
      playSound("hit");
      setStatus(`🤖 Added a chaser! ${activeCount + 1} robots on the map!`);
      refreshGrid();
      updateChaserCount();
    }
  }
}

// Remove (deactivate) the closest active robot chaser
function removeChaser() {
  if (state.phase !== "playing") {
    setStatus("Start the game first!");
    return;
  }
  const active = state.enemies.filter((e) => e.active);
  if (active.length === 0) {
    setStatus("No chasers to remove! Add some with ➕ if you feel lonely!");
    return;
  }

  // Remove the one farthest from the player (least threatening)
  active.sort((a, b) => {
    const da = Math.abs(a.row - state.player.row) + Math.abs(a.col - state.player.col);
    const db = Math.abs(b.row - state.player.row) + Math.abs(b.col - state.player.col);
    return db - da;
  });
  active[0].active = false;
  spawnSparks(active[0].row, active[0].col, "implosion", 10);
  setStatus(`👋 Removed a chaser! ${active.length - 1} robots left.`);
  refreshGrid();
  updateChaserCount();
}

function updateChaserCount() {
  const count = state.enemies.filter((e) => e.active).length;
  if (ui.chaserCount) {
    ui.chaserCount.textContent = count;
  }
}

// Zap — kills one active robot chaser with an explosion effect
function zapEnemy() {
  if (state.phase !== "playing") {
    return;
  }

  // Find active enemies
  const activeEnemies = state.enemies.filter((e) => e.active);
  if (activeEnemies.length === 0) {
    setStatus("No robots to zap!");
    return;
  }

  // Kill a random one (prefer the closest to the player for usefulness)
  activeEnemies.sort((a, b) => {
    const da = Math.abs(a.row - state.player.row) + Math.abs(a.col - state.player.col);
    const db = Math.abs(b.row - state.player.row) + Math.abs(b.col - state.player.col);
    return da - db;
  });
  const target = activeEnemies[0];
  target.active = false;

  // Big explosion effect at the robot's position
  spawnSparks(target.row, target.col, "explosion", 20);
  playSound("hit");
  addScore(5);
  screenShake(false); // light shake on zap
  setStatus("⚡ ZAP! You fried a robot chaser! +5 points!");
  refreshGrid();
  updateHud();
  updateChaserCount();
}

function moveEnemy() {
  if (state.phase !== "playing") {
    return;
  }

  let anyCollision = false;

  for (const enemy of state.enemies) {
    if (!enemy.active) continue;
    const next = findEnemyNextStep(enemy);
    if (!next) {
      continue;
    }
    enemy.row = next.row;
    enemy.col = next.col;

    if (enemy.row === state.player.row && enemy.col === state.player.col) {
      anyCollision = true;
    }
  }

  if (anyCollision) {
    damagePlayer("The dino-bot tagged you. Try a different path!");
  }

  // Danger heartbeat — check if any enemy is within 3 tiles
  let minDist = Infinity;
  for (const enemy of state.enemies) {
    if (!enemy.active) continue;
    const d = Math.abs(enemy.row - state.player.row) + Math.abs(enemy.col - state.player.col);
    if (d < minDist) minDist = d;
  }
  if (minDist <= 3 && minDist > 0) {
    playSound("danger", (4 - minDist) / 3); // closer = louder
  }

  refreshGrid();
}

function findEnemyNextStep(enemy) {
  const queue = [{ row: enemy.row, col: enemy.col }];
  const visited = new Set([`${enemy.row},${enemy.col}`]);
  const parent = new Map();

  const directions = [
    { dr: -1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: 1 }
  ];

  while (queue.length > 0) {
    const current = queue.shift();
    if (current.row === state.player.row && current.col === state.player.col) {
      break;
    }

    for (const dir of directions) {
      const nextRow = current.row + dir.dr;
      const nextCol = current.col + dir.dc;
      const key = `${nextRow},${nextCol}`;

      if (visited.has(key) || isBlocked(nextRow, nextCol)) {
        continue;
      }

      // Robot chaser doesn't walk onto rival chompers
      let blockedByRival = false;
      for (const rival of state.rivals) {
        if (rival.row === nextRow && rival.col === nextCol) {
          blockedByRival = true;
          break;
        }
      }
      if (blockedByRival) {
        continue;
      }

      // Don't walk onto other active enemies
      let blockedByEnemy = false;
      for (const other of state.enemies) {
        if (other === enemy || !other.active) continue;
        if (other.row === nextRow && other.col === nextCol) {
          blockedByEnemy = true;
          break;
        }
      }
      if (blockedByEnemy) {
        continue;
      }

      visited.add(key);
      parent.set(key, `${current.row},${current.col}`);
      queue.push({ row: nextRow, col: nextCol });
    }
  }

  const targetKey = `${state.player.row},${state.player.col}`;
  if (!visited.has(targetKey)) {
    // BFS failed — no connected path to the player (common on generated maps).
    // Fall back to a greedy move: step toward the player along the axis
    // that reduces distance the most, as long as the tile is walkable.
    return greedyStepToward(enemy);
  }

  let stepKey = targetKey;
  let previous = parent.get(stepKey);
  while (previous && previous !== `${enemy.row},${enemy.col}`) {
    stepKey = previous;
    previous = parent.get(stepKey);
  }

  const [row, col] = stepKey.split(",").map(Number);
  return { row, col };
}

// Greedy fallback: try to step toward the player without BFS.
// Used when the robot can't find a connected path (generated maps with random walls).
function greedyStepToward(enemy) {
  const pr = state.player.row;
  const pc = state.player.col;

  // Try the axis with the largest gap first, then the other
  const dr = pr - enemy.row;
  const dc = pc - enemy.col;

  const candidates = [];
  if (Math.abs(dr) >= Math.abs(dc)) {
    if (dr !== 0) candidates.push([enemy.row + Math.sign(dr), enemy.col]);
    if (dc !== 0) candidates.push([enemy.row, enemy.col + Math.sign(dc)]);
  } else {
    if (dc !== 0) candidates.push([enemy.row, enemy.col + Math.sign(dc)]);
    if (dr !== 0) candidates.push([enemy.row + Math.sign(dr), enemy.col]);
  }

  for (const [nr, nc] of candidates) {
    if (!isInside(nr, nc) || isBlocked(nr, nc)) continue;
    // Don't step onto other enemies
    let blocked = false;
    for (const other of state.enemies) {
      if (other === enemy || !other.active) continue;
      if (other.row === nr && other.col === nc) { blocked = true; break; }
    }
    if (blocked) continue;
    // Don't step onto rivals
    for (const rival of state.rivals) {
      if (rival.row === nr && rival.col === nc) { blocked = true; break; }
    }
    if (blocked) continue;
    return { row: nr, col: nc };
  }

  return null; // truly stuck
}

function spawnSparks(row, col, type, count) {
  const firstCell = ui.grid.querySelector(".cell");
  if (!firstCell) {
    return;
  }

  // Calculate the grid's offset within the board-wrap (effects-layer's parent)
  const gridRect = ui.grid.getBoundingClientRect();
  const boardRect = ui.effectsLayer.parentElement.getBoundingClientRect();
  const gridOffsetX = gridRect.left - boardRect.left;
  const gridOffsetY = gridRect.top - boardRect.top;

  const size = firstCell.offsetWidth;
  // Position sparks at the center of the target cell, accounting for grid offset
  const centerX = gridOffsetX + col * size + size / 2;
  const centerY = gridOffsetY + row * size + size / 2;

  for (let i = 0; i < count; i++) {
    const spark = document.createElement("div");
    spark.className = `spark ${type}`;
    spark.style.left = `${centerX}px`;
    spark.style.top = `${centerY}px`;

    if (type === "implosion") {
      // Sparks start far away and converge inward toward the portal
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const distance = 42 + Math.random() * 18;
      spark.style.setProperty("--ix", `${Math.cos(angle) * distance}px`);
      spark.style.setProperty("--iy", `${Math.sin(angle) * distance}px`);
    } else if (type === "explosion") {
      // Sparks burst outward — bigger spread than celebrate
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const distance = 55 + Math.random() * 35;
      spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    } else {
      // Default celebrate/chomp/damage: random outward scatter
      spark.style.setProperty("--dx", `${(Math.random() - 0.5) * 52}px`);
      spark.style.setProperty("--dy", `${(Math.random() - 0.5) * 52}px`);
    }

    ui.effectsLayer.appendChild(spark);
    setTimeout(() => {
      spark.remove();
    }, 600);
  }
}

// Spawn an expanding shockwave ring — the "BOOM" visual for portal explosions
function spawnBoomRing(row, col, color) {
  const firstCell = ui.grid.querySelector(".cell");
  if (!firstCell) {
    return;
  }

  const gridRect = ui.grid.getBoundingClientRect();
  const boardRect = ui.effectsLayer.parentElement.getBoundingClientRect();
  const gridOffsetX = gridRect.left - boardRect.left;
  const gridOffsetY = gridRect.top - boardRect.top;
  const size = firstCell.offsetWidth;

  const ring = document.createElement("div");
  ring.className = "boom-ring";
  ring.style.left = `${gridOffsetX + col * size + size / 2}px`;
  ring.style.top = `${gridOffsetY + row * size + size / 2}px`;
  ring.style.width = `${size}px`;
  ring.style.height = `${size}px`;

  if (color === "blue") {
    ring.style.borderColor = "#7ad6ff";
  }

  ui.effectsLayer.appendChild(ring);
  setTimeout(() => {
    ring.remove();
  }, 700);
}

// ============================================================
// JUICE SYSTEM — screen shake, combo text, level banner, chomp ripple
// ============================================================

// Screen shake — triggers a CSS shake animation on the board
function screenShake(hard = false) {
  const board = document.querySelector(".board-wrap");
  if (!board) return;
  board.classList.remove("shake", "shake-hard");
  void board.offsetWidth; // force reflow to restart animation
  board.classList.add(hard ? "shake-hard" : "shake");
  setTimeout(() => {
    board.classList.remove("shake", "shake-hard");
  }, hard ? 500 : 400);
}

// Combo system — tracks consecutive chomps within a time window
state.combo = 0;
state.comboTimer = null;
const COMBO_WINDOW = 1200; // ms window to chain chomps

function bumpCombo() {
  state.combo++;
  if (state.combo > state.maxComboThisLevel) {
    state.maxComboThisLevel = state.combo;
  }
  if (state.comboTimer) clearTimeout(state.comboTimer);
  state.comboTimer = setTimeout(() => {
    state.combo = 0;
  }, COMBO_WINDOW);

  if (state.combo >= 2) {
    showComboText(state.combo);
    playSound("combo", state.combo);
  }
}

function showComboText(combo) {
  const board = document.querySelector(".board-wrap");
  if (!board) return;

  const el = document.createElement("div");
  el.className = "combo-text";
  const labels = ["", "", "NICE!", "COOL!", "GREAT!", "AWESOME!", "RAD!", "MEGA!", "SUPER!", "ULTRA!", "LEGENDARY!"];
  const label = labels[Math.min(combo, labels.length - 1)] || "LEGENDARY!";
  el.textContent = `${label} x${combo}`;
  board.appendChild(el);

  setTimeout(() => el.remove(), 800);
}

// Level start banner — sweeps across the board
function showLevelBanner(levelName) {
  const board = document.querySelector(".board-wrap");
  if (!board) return;

  // Remove any existing banner
  const existing = board.querySelector(".level-banner");
  if (existing) existing.remove();

  const el = document.createElement("div");
  el.className = "level-banner";
  el.innerHTML = `${levelName}<span class="banner-sub">Go!</span>`;
  board.appendChild(el);

  setTimeout(() => el.remove(), 1500);
}

// Chomp ripple — expanding ring from a chomped dino cell
function spawnChompRipple(row, col) {
  const firstCell = ui.grid.querySelector(".cell");
  if (!firstCell) return;

  const gridRect = ui.grid.getBoundingClientRect();
  const boardRect = ui.effectsLayer.parentElement.getBoundingClientRect();
  const gridOffsetX = gridRect.left - boardRect.left;
  const gridOffsetY = gridRect.top - boardRect.top;
  const size = firstCell.offsetWidth;

  const ripple = document.createElement("div");
  ripple.className = "chomp-ripple";
  ripple.style.left = `${gridOffsetX + col * size + size / 2}px`;
  ripple.style.top = `${gridOffsetY + row * size + size / 2}px`;
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;

  ui.effectsLayer.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);
}

function ensureAudio() {
  if (audioContext) {
    return;
  }

  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) {
    return;
  }

  audioContext = new Ctx();
}

function playSound(type) {
  if (!audioContext || audioContext.state === "suspended") {
    return;
  }

  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.connect(audioContext.destination);

  // Helper: play one tone with frequency ramp, waveform, gain envelope
  function tone(t, freq, dur, wave, peak, freqEnd) {
    const osc = audioContext.createOscillator();
    const g = audioContext.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + t);
    if (freqEnd !== undefined && freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), now + t + dur);
    }
    g.gain.setValueAtTime(0.0001, now + t);
    g.gain.exponentialRampToValueAtTime(peak, now + t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(now + t);
    osc.stop(now + t + dur);
  }

  // Helper: short noise burst for percussive effects
  function noiseBurst(t, dur, peak, filterFreq) {
    const len = Math.floor(audioContext.sampleRate * dur);
    const buffer = audioContext.createBuffer(1, len, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = audioContext.createBufferSource();
    src.buffer = buffer;
    const filter = audioContext.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq || 1000;
    const g = audioContext.createGain();
    g.gain.setValueAtTime(peak, now + t);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(now + t);
    src.stop(now + t + dur);
  }

  const sounds = {
    // Chomp: quick descending crunch with a noise burst — pitches up with combo!
    chomp() {
      const combo = state.combo || 0;
      const pitchMult = 1 + combo * 0.06; // each combo step raises pitch ~6%
      tone(0, 600 * pitchMult, 0.06, "square", 0.12, 200 * pitchMult);
      noiseBurst(0.01, 0.08, 0.06, 800 * pitchMult);
      tone(0.04, 320 * pitchMult, 0.05, "square", 0.08, 120 * pitchMult);
    },
    // Hit: harsh descending sawtooth + noise hit
    hit() {
      tone(0, 300, 0.15, "sawtooth", 0.18, 80);
      noiseBurst(0, 0.12, 0.1, 500);
      tone(0.06, 160, 0.12, "sawtooth", 0.12, 60);
    },
    // Level complete: happy ascending fanfare arpeggio
    level() {
      const notes = [523, 659, 784, 1047, 1319];
      notes.forEach((f, i) => tone(i * 0.08, f, 0.14, "triangle", 0.11));
      // Sparkle at the end
      tone(notes.length * 0.08, 1568, 0.25, "triangle", 0.13);
      noiseBurst(notes.length * 0.08, 0.1, 0.03, 4000);
    },
    // Win: triumphant fanfare
    win() {
      const notes = [523, 659, 784, 1047, 784, 1047, 1319];
      notes.forEach((f, i) => tone(i * 0.13, f, 0.16, "triangle", 0.12));
      tone(notes.length * 0.13, 1568, 0.3, "triangle", 0.14);
    },
    // Shield: shimmering protective sound
    shield() {
      tone(0, 440, 0.12, "sine", 0.1, 880);
      tone(0.06, 660, 0.12, "sine", 0.1, 1320);
      tone(0.12, 880, 0.18, "sine", 0.1, 1760);
    },
    // Blip: soft UI tick
    blip() {
      tone(0, 380, 0.05, "sine", 0.06, 280);
    },
    // Warp: teleport zwoop — rising then falling sweep
    warp() {
      tone(0, 200, 0.12, "sine", 0.12, 1200);
      tone(0.1, 1200, 0.15, "sine", 0.1, 150);
      noiseBurst(0.05, 0.1, 0.04, 2000);
    },
    // Grow: power-up surge — ascending tones with shimmer
    grow() {
      tone(0, 330, 0.08, "triangle", 0.1, 660);
      tone(0.07, 440, 0.08, "triangle", 0.1, 880);
      tone(0.14, 660, 0.08, "triangle", 0.1, 1320);
      tone(0.21, 880, 0.2, "triangle", 0.14, 1760);
      noiseBurst(0.18, 0.06, 0.03, 3000);
    },
    // Danger: heartbeat thump — plays when enemies are within 3 tiles
    danger() {
      const intensity = Math.min(1, (arguments[0] || 0.5));
      tone(0, 80, 0.08, "sine", 0.15 * intensity);
      tone(0.12, 60, 0.06, "sine", 0.1 * intensity);
    },
    // Combo chime: bright ascending ping for combo milestones
    combo() {
      const level = arguments[0] || 2;
      const base = 660 + level * 40;
      tone(0, base, 0.06, "sine", 0.08, base * 1.5);
      tone(0.04, base * 1.3, 0.08, "sine", 0.06, base * 2);
    }
  };

  const fn = sounds[type];
  if (fn) {
    fn.apply(null, Array.prototype.slice.call(arguments, 1));
  }
}

// ============================================================
// BACKGROUND MUSIC — a simple, cheerful looping melody
// ============================================================
state._musicTimer = null;
state._musicEnabled = false;

function startMusic() {
  if (state._musicTimer || !audioContext || audioContext.state === "suspended") {
    return;
  }
  state._musicEnabled = true;

  // A cheerful 8-note melody in C major, looped
  const melody = [
    { f: 523, d: 0.22 }, // C5
    { f: 659, d: 0.22 }, // E5
    { f: 784, d: 0.22 }, // G5
    { f: 659, d: 0.22 }, // E5
    { f: 587, d: 0.22 }, // D5
    { f: 698, d: 0.22 }, // F5
    { f: 880, d: 0.22 }, // A5
    { f: 698, d: 0.44 }, // F5 (longer)
  ];

  let beat = 0;

  function playNextNote() {
    if (!state._musicEnabled || !audioContext) return;

    const note = melody[beat % melody.length];
    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const g = audioContext.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(note.f, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + note.d);

    osc.connect(g);
    g.connect(audioContext.destination);
    osc.start(now);
    osc.stop(now + note.d);

    beat++;
    state._musicTimer = setTimeout(playNextNote, note.d * 1000);
  }

  playNextNote();
}

function stopMusic() {
  state._musicEnabled = false;
  if (state._musicTimer) {
    clearTimeout(state._musicTimer);
    state._musicTimer = null;
  }
}

function handleOverlayAction() {
  ensureAudio();
  if (audioContext && audioContext.state === "suspended") {
    audioContext.resume();
  }

  if (typeof state.overlayAction === "function") {
    const fn = state.overlayAction;
    state.overlayAction = null;
    fn();
  }
}

// ============================================================
// AI AUTO-PLAY — the brain that plays the game by itself
// ============================================================
const AI = {
  active: false,
  vsAi: false, // AI vs AI mode — two AIs battle
  timer: null,
  interval: 90, // ms between moves — very fast!
};

function aiToggle() {
  if (AI.active) {
    aiStop();
    setStatus("🧠 AI turned off. You're back in control!");
  } else {
    ensureAudio();
    if (audioContext && audioContext.state === "suspended") {
      audioContext.resume();
    }
    // If not currently playing, start the game
    if (state.phase !== "playing") {
      if (state.phase === "victory" || state.phase === "gameover") {
        resetRunState();
      }
      state.phase = "playing";
      drawGrid();
      updateHud();
      startEnemyLoop();
    }
    aiStart();
  }
}

function aiStart() {
  AI.active = true;
  ui.aiBtn.classList.add("active");
  ui.aiBtn.textContent = "🧠 AI On";
  setStatus("🧠 AI is playing! Sit back and watch the brain work!");
  aiTick();
}

function aiStop() {
  AI.active = false;
  AI.vsAi = false;
  if (AI.timer) {
    clearTimeout(AI.timer);
    AI.timer = null;
  }
  ui.aiBtn.classList.remove("active");
  ui.aiBtn.textContent = "🧠 AI Play";
  ui.aiVsAiBtn.classList.remove("active");
  ui.aiVsAiBtn.textContent = "🤖 AI vs AI";
}

// AI vs AI — the AI plays as you, AND rival chompers compete to eat dinos too
function aiVsAiToggle() {
  if (AI.vsAi) {
    aiStop();
    setStatus("🤖 AI vs AI turned off.");
    return;
  }

  // Stop regular AI if running
  if (AI.active) {
    aiStop();
  }

  ensureAudio();
  if (audioContext && audioContext.state === "suspended") {
    audioContext.resume();
  }

  // Start the game if needed
  if (state.phase !== "playing") {
    if (state.phase === "victory" || state.phase === "gameover") {
      resetRunState();
    }
    state.phase = "playing";
    drawGrid();
    updateHud();
    startEnemyLoop();
  }

  AI.vsAi = true;
  AI.active = true;
  ui.aiVsAiBtn.classList.add("active");
  ui.aiVsAiBtn.textContent = "🤖 AI vs AI On";

  // Spawn rival chompers if there are none
  if (state.rivals.length === 0) {
    spawnRivals(2);
  }

  setStatus("🤖 AI vs AI! Your AI chomper races the rival AI chompers — who eats more dinos?");
  aiTick();
}

// Spawn rival chompers at random open positions
function spawnRivals(count) {
  const rows = state.map.length;
  const cols = state.map[0].length;
  let placed = 0;
  let attempts = 0;
  while (placed < count && attempts < 150) {
    const r = 1 + Math.floor(Math.random() * (rows - 2));
    const c = 1 + Math.floor(Math.random() * (cols - 2));
    if (state.map[r][c] !== TILE.PATH) { attempts++; continue; }
    if (r === state.player.row && c === state.player.col) { attempts++; continue; }
    let onEnemy = false;
    for (const e of state.enemies) {
      if (e.active && e.row === r && e.col === c) { onEnemy = true; break; }
    }
    if (onEnemy) { attempts++; continue; }
    let onRival = false;
    for (const rv of state.rivals) {
      if (rv.row === r && rv.col === c) { onRival = true; break; }
    }
    if (onRival) { attempts++; continue; }

    state.rivals.push({ row: r, col: c, startRow: r, startCol: c });
    spawnSparks(r, c, "celebrate", 8);
    placed++;
    attempts++;
  }

  // Restart the enemy loop to include rivals
  startEnemyLoop();
  drawGrid();
}

// Main AI brain tick — called repeatedly
function aiTick() {
  if (!AI.active) {
    return;
  }

  // Stop if game ended or paused
  if (state.phase !== "playing") {
    aiStop();
    setStatus("🧠 AI stopped — game ended or paused.");
    return;
  }

  if (isStunned()) {
    // Wait for stun to wear off
    AI.timer = setTimeout(aiTick, AI.interval);
    return;
  }

  // --- NEW: If the user just made a move via touch, give a brief cooldown
  // so the AI doesn't immediately overwrite the user's input. This makes
  // the touch controls feel responsive even when AI is playing.
  if (state._userInputPending) {
    // One tick after user input, clear the flag so AI resumes normal scanning
    if (AI.userInputTimer) {
      clearTimeout(AI.userInputTimer);
      AI.userInputTimer = null;
    }
    AI.userInputTimer = setTimeout(() => {
      state._userInputPending = false;
    }, 300); // 300ms cooldown gives user time to see their move
    // Skip the AI move this tick so the user's move stays visible
    AI.timer = setTimeout(aiTick, AI.interval);
    return;
  }

  // 0. Emergency: if a robot is right next to us (distance 1), zap it!
  const activeEnemies = state.enemies.filter((e) => e.active);
  if (activeEnemies.length > 0) {
    activeEnemies.sort((a, b) => {
      const da = Math.abs(a.row - state.player.row) + Math.abs(a.col - state.player.col);
      const db = Math.abs(b.row - state.player.row) + Math.abs(b.col - state.player.col);
      return da - db;
    });
    const dist = Math.abs(activeEnemies[0].row - state.player.row) +
                 Math.abs(activeEnemies[0].col - state.player.col);
    if (dist <= 1) {
      zapEnemy();
      AI.timer = setTimeout(aiTick, AI.interval);
      return;
    }
  }

  // 1. Find the nearest dino and move TOWARD it — walk onto it to eat
  const move = aiFindBestMove();
  if (move) {
    attemptMove(move);
  } else {
    // No reachable dinos — maybe we need to use a portal or just wait
    // Try a random valid move to unstick
    const dirs = ["up", "down", "left", "right"];
    // Shuffle directions for more natural movement
    const shuffled = dirs.slice().sort(() => Math.random() - 0.5);
    for (const d of shuffled) {
      const delta = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[d];
      const tr = state.player.row + delta[0];
      const tc = state.player.col + delta[1];
      if (isBlocked(tr, tc)) continue;
      // Don't walk onto enemies or rivals
      let blocked = false;
      for (const enemy of state.enemies) {
        if (enemy.active && enemy.row === tr && enemy.col === tc) { blocked = true; break; }
      }
      if (blocked) continue;
      for (const rival of state.rivals) {
        if (rival.row === tr && rival.col === tc) { blocked = true; break; }
      }
      if (blocked) continue;
      attemptMove(d);
      break;
    }
  }

  AI.timer = setTimeout(aiTick, AI.interval);
}

// BFS to find the nearest dino, return the first move direction toward it.
// The AI walks directly onto dino tiles to eat them — it NEVER chomps from distance.
function aiFindBestMove() {
  const startR = state.player.row;
  const startC = state.player.col;

  const directions = [
    { dr: -1, dc: 0, name: "up" },
    { dr: 0, dc: -1, name: "left" },
    { dr: 1, dc: 0, name: "down" },
    { dr: 0, dc: 1, name: "right" },
  ];

  // BFS: find nearest dino tile that's walkable
  const queue = [{ row: startR, col: startC, dir: null, dist: 0 }];
  const visited = new Set([`${startR},${startC}`]);

  while (queue.length > 0) {
    const current = queue.shift();

    // Found a dino! Return the first move direction that leads here
    if (state.map[current.row][current.col] === TILE.DINO) {
      return current.dir;
    }

    for (const dir of directions) {
      const nr = current.row + dir.dr;
      const nc = current.col + dir.dc;
      const key = `${nr},${nc}`;

      if (visited.has(key) || !isInside(nr, nc)) {
        continue;
      }

      // Don't walk into walls
      if (state.map[nr][nc] === TILE.WALL) {
        continue;
      }

      // Don't step directly onto any active enemy
      let blockedByEnemy = false;
      for (const enemy of state.enemies) {
        if (enemy.active && enemy.row === nr && enemy.col === nc) {
          blockedByEnemy = true;
          break;
        }
      }
      if (blockedByEnemy) {
        continue;
      }

      // Don't step onto a rival chomper
      let blockedByRival = false;
      for (const rival of state.rivals) {
        if (rival.row === nr && rival.col === nc) {
          blockedByRival = true;
          break;
        }
      }
      if (blockedByRival) {
        continue;
      }

      visited.add(key);
      const firstDir = current.dir || dir.name;
      queue.push({ row: nr, col: nc, dir: firstDir, dist: current.dist + 1 });
    }
  }

  // No dino reachable by normal walking — try heading toward a portal exit
  // to teleport and reach dinos on the other side of the map
  for (let i = 0; i < state.exits.length; i++) {
    const exit = state.exits[i];
    const exitDist = Math.abs(startR - exit.row) + Math.abs(startC - exit.col);
    if (exitDist > 0) {
      // BFS toward the exit tile specifically
      const exitQueue = [{ row: startR, col: startC, dir: null }];
      const exitVisited = new Set([`${startR},${startC}`]);

      while (exitQueue.length > 0) {
        const cur = exitQueue.shift();
        if (cur.row === exit.row && cur.col === exit.col && cur.dir) {
          return cur.dir;
        }

        for (const dir of directions) {
          const nr = cur.row + dir.dr;
          const nc = cur.col + dir.dc;
          const key = `${nr},${nc}`;

          if (exitVisited.has(key) || !isInside(nr, nc)) {
            continue;
          }
          if (state.map[nr][nc] === TILE.WALL) {
            continue;
          }
          if (nr === er && nc === ec) {
            continue;
          }

          // Don't step onto a rival chomper
          let blockedByRival = false;
          for (const rival of state.rivals) {
            if (rival.row === nr && rival.col === nc) {
              blockedByRival = true;
              break;
            }
          }
          if (blockedByRival) {
            continue;
          }

          exitVisited.add(key);
          const firstDir = cur.dir || dir.name;
          exitQueue.push({ row: nr, col: nc, dir: firstDir });
        }
      }
    }
  }

  return null;
}

function bindEvents() {
  ui.startBtn.addEventListener("click", () => {
    ensureAudio();
    if (audioContext && audioContext.state === "suspended") {
      audioContext.resume();
    }
    if (state.phase === "paused") {
      togglePause();
      return;
    }
    startPlaying();
  });

  ui.pauseBtn.addEventListener("click", () => {
    togglePause();
  });

  ui.restartBtn.addEventListener("click", () => {
    ensureAudio();
    aiStop();
    resetRunState();
    startPlaying();
  });

  // Restart button on the level-complete overlay
  if (ui.overlayRestart) {
    ui.overlayRestart.addEventListener("click", () => {
      hideOverlay();
      aiStop();
      resetRunState();
      startPlaying();
    });
  }

  ui.aiBtn.addEventListener("click", () => {
    aiToggle();
  });

  ui.aiVsAiBtn.addEventListener("click", () => {
    aiVsAiToggle();
  });

  ui.zapBtn.addEventListener("click", () => {
    ensureAudio();
    zapEnemy();
  });

  // Speed selector buttons
  document.querySelectorAll(".speed-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".speed-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.speedMode = btn.dataset.speed;
      // Reset the "always faster" acceleration when switching away
      if (state.speedMode !== "always") {
        state._alwaysFasterAccel = 0;
      }
      // Restart enemy loop immediately to apply new speed
      if (state.phase === "playing") {
        startEnemyLoop();
      }
      const labels = { normal: "Normal", slow: "🐢 Slower", veryfast: "🚀 Faster", always: "⚡ Always Faster", veryslow: "🐌 Very Slow" };
      setStatus(`Speed: ${labels[state.speedMode]}!`);
    });
  });

  // Exit buttons — reset to start screen
  document.querySelectorAll(".exit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      stopFireworks();
      aiStop();
      resetRunState();
      hideOverlay();
      setStatus("Exited! Press Play to start again.");
    });
  });

  ui.addChaserBtn.addEventListener("click", () => {
    ensureAudio();
    addChaser();
  });

  ui.removeChaserBtn.addEventListener("click", () => {
    ensureAudio();
    removeChaser();
  });

  ui.overlayAction.addEventListener("click", handleOverlayAction);
  // Also listen for touch/pointer events on touch devices
  ui.overlayAction.addEventListener("touchend", handleOverlayAction);
  ui.overlayAction.addEventListener("pointerdown", handleOverlayAction);

  document.querySelectorAll(".touch-btn[data-direction]").forEach((button) => {
    button.addEventListener("click", () => {
      ensureAudio();
      state._userInputPending = true; 
      attemptMove(button.dataset.direction);
    });
  });

  document.querySelectorAll(".touch-btn[data-action='chomp']").forEach((button) => {
    button.addEventListener("click", () => {
      ensureAudio();
      doChomp();
    });
  });

  document.addEventListener("keydown", (event) => {
    ensureAudio();

    const key = event.key.toLowerCase();

    if (key === "p") {
      togglePause();
      event.preventDefault();
      return;
    }

    if (key === "z") {
      zapEnemy();
      event.preventDefault();
      return;
    }

    if (key === " " || key === "enter") {
      if (!ui.overlay.classList.contains("hidden")) {
        handleOverlayAction();
      } else {
        doChomp();
      }
      event.preventDefault();
      return;
    }

    const mapKey = {
      arrowup: "up",
      w: "up",
      arrowdown: "down",
      s: "down",
      arrowleft: "left",
      a: "left",
      arrowright: "right",
      d: "right"
    };

    const direction = mapKey[key];
    if (direction) {
      attemptMove(direction);
      event.preventDefault();
    }
  });

  // Customizer: apply changes live
  function applyCustomization() {
    const root = document.documentElement;
    root.style.setProperty("--player-color", ui.playerColor.value);
    root.style.setProperty("--player-border", shadeColor(ui.playerColor.value, -20));
    root.style.setProperty("--player-size", ui.playerSize.value + "px");
    ui.playerSizeVal.textContent = ui.playerSize.value;

    root.style.setProperty("--enemy-color", ui.enemyColor.value);
    root.style.setProperty("--enemy-border", shadeColor(ui.enemyColor.value, 20));
    root.style.setProperty("--enemy-size", ui.enemySize.value + "px");
    ui.enemySizeVal.textContent = ui.enemySize.value;

    root.style.setProperty("--dino-color", ui.dinoColor.value);
    root.style.setProperty("--dino-border", shadeColor(ui.dinoColor.value, -15));
    root.style.setProperty("--dino-size", ui.dinoSize.value + "px");
    ui.dinoSizeVal.textContent = ui.dinoSize.value;
  }

  ui.playerColor.addEventListener("input", applyCustomization);
  ui.playerSize.addEventListener("input", applyCustomization);
  ui.enemyColor.addEventListener("input", applyCustomization);
  ui.enemySize.addEventListener("input", applyCustomization);
  ui.dinoColor.addEventListener("input", applyCustomization);
  ui.dinoSize.addEventListener("input", applyCustomization);

  ui.customizeDone.addEventListener("click", () => {
    ui.customizer.classList.add("hidden");
    setStatus("Customized! Looking cool!");
  });

  ui.customizeReset.addEventListener("click", () => {
    ui.playerColor.value = "#ffd43f";
    ui.playerSize.value = 46;
    ui.enemyColor.value = "#ed4c68";
    ui.enemySize.value = 46;
    ui.dinoColor.value = "#5b9cf5";
    ui.dinoSize.value = 46;
    applyCustomization();
  });

  // Reposition sprites when viewport changes tile size (responsive breakpoint)
  window.addEventListener("resize", () => {
    if (state._cellMap && state._cellMap.length) {
      updateSprites();
    }
  });
}

// ============================================================
// BIOME BACKGROUND SYSTEM - select a background theme for the game
// ============================================================

const biomes = {
  ocean: {
    name: "Ocean",
    gradient: "radial-gradient(circle at 30% 20%, #1a1f3a, #0d0f17 80%)",
    description: "Deep blue sea with mysterious underwater life. Calm waves or stormy waters.",
    color: "#1a1f3a"
  },
  forest: {
    name: "Forest",
    gradient: "linear-gradient(180deg, #2d5a27, #1b3a1e)",
    description: "Lush green woods with sunlight filtering through the canopy. Peaceful or mysterious.",
    color: "#2d5a27"
  },
  desert: {
    name: "Desert",
    gradient: "linear-gradient(180deg, #f5e1a6, #d49e2c)",
    description: "Golden sand dunes under a scorching sun. Endless horizon, heat shimmer.",
    color: "#f5e1a6"
  },
  tundra: {
    name: "Tundra",
    gradient: "linear-gradient(180deg, #a0c4ff, #e0ffff)",
    description: "Frozen expanse with Northern Lights. Crunching snow, icy winds.",
    color: "#a0c4ff"
  },
  savannah: {
    name: "Savannah",
    gradient: "linear-gradient(180deg, #ffd39b, #f08a5d)",
    description: "Wide grasslands with acacia trees. Sunset over the plains, wildlife roaming.",
    color: "#ffd39b"
  },
  mountains: {
    name: "Mountains",
    gradient: "linear-gradient(180deg, #2c3e50, #1a1f36)",
    description: "Tall peaks capped with snow. Rocky ridges, alpine lakes, thin air.",
    color: "#2c3e50"
  },
  wetlands: {
    name: "Wetlands",
    gradient: "radial-gradient(circle at 50% 30%, #4a90e2, #2d5a87)",
    description: "Mysterious swamps and marshes. Mist rising, dragonflies, hidden dangers.",
    color: "#4a90e2"
  },
  canyon: {
    name: "Canyon",
    gradient: "linear-gradient(180deg, #8b5a2b, #2d1b10)",
    description: "Red rock canyons with winding river. Layered geology, echoing depths.",
    color: "#8b5a2b"
  },
  rainbow: {
    name: "Rainbow",
    gradient: "radial-gradient(circle at center, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #8b00ff)",
    description: "vibrant magical sky. Colors swirl and shift, wonder and delight.",
    color: "#ff0000"
  },
  space: {
    name: "Space",
    gradient: "linear-gradient(180deg, #050511, #000000)",
    description: "Deep space with distant stars and nebulae. Infinite, peaceful, mysterious.",
    color: "#050511"
  }
};

// Inject biome buttons into the customizer biome grid
function injectBiomeButtons() {
  const grid = document.getElementById("biome-grid");
  if (!grid) return;
  
  grid.innerHTML = "";
  grid.style.display = "grid";
  grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(110px, 1fr))";
  grid.style.gap = "12px";
  grid.style.justifyContent = "center";
  
  // Add a "None" / default option first
  const noneBtn = document.createElement("button");
  noneBtn.type = "button";
  noneBtn.className = "btn btn-secondary biome-btn";
  noneBtn.dataset.biome = "none";
  noneBtn.innerHTML = "Default";
  noneBtn.style.border = "2px solid var(--muted)";
  noneBtn.style.background = "none";
  noneBtn.style.color = "#bfd0eb";
  noneBtn.style.fontSize = "0.85rem";
  noneBtn.style.padding = "8px 4px";
  noneBtn.style.borderRadius = "10px";
  noneBtn.title = "Use default game background";
  grid.appendChild(noneBtn);
  
  // Add biome buttons
  const keys = Object.keys(biomes);
  keys.forEach((key, i) => {
    const b = biomes[key];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn biome-btn";
    btn.dataset.biome = key;
    btn.style.animationDelay = `${i * 70}ms`;
    btn.innerHTML = `<div style="font-size:1.2rem;">${b.name.charAt(0)}</div><div style="font-size:0.7rem;opacity:0.9;">${b.name}</div>`;
    btn.style.background = b.gradient;
    btn.style.color = "#fff";
    btn.style.fontWeight = "700";
    btn.style.border = "none";
    btn.style.borderRadius = "12px";
    btn.style.padding = "10px 6px";
    btn.style.transition = "transform 0.15s, box-shadow 0.15s";
    btn.title = b.description;
    grid.appendChild(btn);
  });
  
  // Add click handlers
  document.querySelectorAll(".biome-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const biomeKey = btn.dataset.biome;
      selectBiome(biomeKey);
    });
  });
  
  // Initial selection: first biome (ocean) or none
  const firstKey = keys[0];
  if (document.querySelector(` .biome-btn[data-biome="${firstKey}"]`)) {
    document.querySelector(` .biome-btn[data-biome="${firstKey}"]`).click();
  } else {
    document.querySelector(".biome-btn[data-biome=\"none\"]").click();
  }
}

// Apply a selected biome background
function selectBiome(key) {
  const overlay = document.getElementById("overlay");
  const htmlEl = document.documentElement;
  
  // Hide the customizer if still open
  const customizer = document.getElementById("customizer");
  if (customizer) customizer.classList.add("hidden");
  
  if (key === "none") {
    // Reset to original background
    htmlEl.style.background = "";
    htmlEl.style.backgroundImage = "";
    htmlEl.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#101a26";
    setStatus("Background reset to default.");
    return;
  }
  
  const biome = biomes[key];
  if (!biome) return;
  
  // Apply gradient background to the html element
  htmlEl.style.background = biome.gradient;
  htmlEl.style.backgroundSize = "cover";
  htmlEl.style.backgroundAttachment = "fixed";
  
  // Update a CSS variable so other elements can reference it
  htmlEl.style.setProperty("--biome-color", biome.color);
  
  // Optional: subtle tint to the game area
  const board = document.querySelector(".board-wrap");
  if (board) {
    board.style.background = "rgba(16, 26, 38, 0.6)";
  }
  
  setStatus(`Biome changed to ${biome.name} - ${biome.description}`);
}

// Initialize biome system on DOM load
document.addEventListener("DOMContentLoaded", injectBiomeButtons);

// Lighten a hex colour by a percentage (used for subtle tint variants)
function lightenColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + Math.round(255 * percent / 100)));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * percent / 100)));
  const b = Math.max(0, Math.min(255, (num & 0xff) + Math.round(255 * percent / 100)));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

bindEvents();
resetRunState();
showOverlay(
  "Welcome, Liam! 🦖",
  "Collect all dinos in each maze. Press Space to CHOMP nearby dinos! Each dino you eat makes your chomper BIGGER and STRONGER — grow from Tiny to Colossus! Watch out for rival chompers 🦖 that compete for dinos, and the robot chaser 🤖 that hunts you down! Evolve every level for even more power!",
  "Start Adventure",
  () => {
    hideOverlay();
    startPlaying();
  }
);
