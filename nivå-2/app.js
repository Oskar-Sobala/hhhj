// app.js
// Din uppgift: Koppla ihop robot-logiken med gränssnittet!

// === STEG 1: Hämta referenser till DOM-element ===

const grid = document.getElementById('grid');
const forwardBtn = document.getElementById('forward-btn');
const rightBtn = document.getElementById('right-btn');
const leftBtn = document.getElementById('left-btn');
const resetBtn = document.getElementById('reset-btn');

const xDisplay = document.getElementById('x-display');
const yDisplay = document.getElementById('y-display');
const directionDisplay = document.getElementById('direction-display');

let robotElement;


// === STEG 2: Skapa rutnätets celler ===

function createGrid() {
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement('div');
    cell.className = 'grid-cell bg-gray-800 border border-gray-600';
    grid.appendChild(cell);
  }
}


// === STEG 3: Skapa robot-elementet ===

function createRobot() {
  robotElement = document.createElement('div');
  robotElement.className = 'robot';
  robotElement.textContent = '🤖';
  
  // Placera roboten i grid-position
  robotElement.style.gridColumnStart = 1;
  robotElement.style.gridRowStart = 1;
  
  grid.appendChild(robotElement);
}


// === STEG 4: Huvudfunktionen - updateUI() ===

/**
 * Denna funktion läser av robot.x, robot.y och robot.direction
 * och uppdaterar gränssnittet så det matchar
 */
function updateUI() {
  console.log('🔄 Uppdaterar UI...', robot.getPosition());
  
  // Uppdatera robotens position i rutnätet
  // CSS Grid är 1-baserat, så vi lägger till 1
  // Y-axeln går uppifrån och ner i CSS, så vi "vänder" den
  robotElement.style.gridColumnStart = robot.x + 1;
  robotElement.style.gridRowStart = (9 - robot.y) + 1;
  
  // Uppdatera robotens rotation baserat på direction
  const rotations = {
    'NORTH': 0,
    'EAST': 90,
    'SOUTH': 180,
    'WEST': 270
  };
  
  const rotation = rotations[robot.direction];
  robotElement.style.transform = `rotate(${rotation}deg)`;
  
  // Uppdatera status-displayen
  xDisplay.textContent = robot.x;
  yDisplay.textContent = robot.y;
  directionDisplay.textContent = robot.direction;
}


// === STEG 5: Koppla knappar till robot-metoder ===

forwardBtn.addEventListener('click', () => {
  robot.moveForward();
  updateUI();
});

rightBtn.addEventListener('click', () => {
  robot.turnRight();
  updateUI();
});

leftBtn.addEventListener('click', () => {
  robot.turnLeft();
  updateUI();
});

resetBtn.addEventListener('click', () => {
  robot.reset();
  updateUI();
});


// === STEG 6: Initialisering ===

// Denna funktion körs när sidan laddas
function init() {
  console.log('🚀 Initialiserar Grid-Bot Navigator...');
  
  createGrid();
  createRobot();
  updateUI(); // Se till att UI matchar initial state
  
  console.log('✅ Redo att navigera!');
}

// Kör init när DOM:en är laddad
init();