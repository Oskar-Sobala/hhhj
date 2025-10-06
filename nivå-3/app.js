// app.js
// Din uppgift: Implementera fetch och kommando-exekvering!

// === DOM-referenser ===
const grid = document.getElementById('grid');
const missionInfo = document.getElementById('mission-info');
const executeBtn = document.getElementById('execute-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const randomMissionBtn = document.getElementById('random-mission-btn');

const xDisplay = document.getElementById('x-display');
const yDisplay = document.getElementById('y-display');
const directionDisplay = document.getElementById('direction-display');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

let robotElement;
let currentMission = null;
let isExecuting = false;


// === Grundläggande funktioner (från Nivå 2) ===

function createGrid() {
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement('div');
    cell.className = 'grid-cell bg-gray-800 border border-gray-600';
    grid.appendChild(cell);
  }
}

function createRobot() {
  robotElement = document.createElement('div');
  robotElement.className = 'robot';
  robotElement.textContent = '🤖';
  robotElement.style.gridColumn = '1';
  robotElement.style.gridRow = '10';
  grid.appendChild(robotElement);
}

function updateUI() {
  robotElement.style.gridColumn = robot.x + 1;
  robotElement.style.gridRow = (10 - robot.y);

  const rotations = { 'NORTH': 0, 'EAST': 90, 'SOUTH': 180, 'WEST': 270 };
  robotElement.style.transform = `rotate(${rotations[robot.direction]}deg)`;

  xDisplay.textContent = robot.x;
  yDisplay.textContent = robot.y;
  directionDisplay.textContent = robot.direction;
}


// === Nivå 3: DINA UPPGIFTER ===

/**
 * Hämtar ett uppdrag från missions/mission-X.json
 */
async function fetchMission(missionNumber) {
  try {
    const response = await fetch(`missions/mission-${missionNumber}.json`);
    if (!response.ok) throw new Error('Kunde inte hämta uppdrag');
    const data = await response.json();
    console.log(`📦 Hämtade uppdrag ${missionNumber}:`, data);
    return data;
  } catch (error) {
    console.error('❌ Fel vid hämtning:', error);
    alert('Kunde inte hämta uppdraget. Kontrollera att du kör med en lokal server (Live Server).');
    return null;
  }
}

/**
 * Översätter ett kommando till en robot-metod
 */
function executeCommand(command) {
  switch (command) {
    case 'FORWARD':
      robot.moveForward();
      break;
    case 'BACK':
      robot.moveBackward?.(); // om du har en bakåt-funktion
      break;
    case 'RIGHT':
      robot.turnRight();
      break;
    case 'LEFT':
      robot.turnLeft();
      break;
    default:
      console.warn('⚠️ Okänt kommando:', command);
  }
}

/**
 * Exekverar alla kommandon i sekvens med fördröjning
 */
async function executeCommands(commands) {
  isExecuting = true;
  executeBtn.disabled = true;
  stopBtn.disabled = false;
  robotElement.classList.add('executing');

  for (let i = 0; i < commands.length; i++) {
    if (!isExecuting) break;

    const command = commands[i];
    console.log(`▶️ Kör kommando ${i + 1}/${commands.length}: ${command}`);

    executeCommand(command);
    updateUI();
    updateProgress(i + 1, commands.length);

    await sleep(500); // väntar 0.5 sekunder mellan varje kommando
  }

  // Rensa status
  robotElement.classList.remove('executing');
  executeBtn.disabled = false;
  stopBtn.disabled = true;

  if (isExecuting) {
    alert('✅ Uppdrag slutfört!');
  }
  isExecuting = false;
}

/**
 * Väntar ett antal millisekunder
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Uppdaterar progressbar
 */
function updateProgress(current, total) {
  if (total === 0) {
    progressBar.style.width = '0%';
    progressText.textContent = `0/0`;
    return;
  }
  const percentage = (current / total) * 100;
  progressBar.style.width = `${percentage}%`;
  progressText.textContent = `${current}/${total}`;
}

/**
 * Visar uppdragsinformation
 */
function displayMission(mission) {
  if (!mission) {
    missionInfo.innerHTML = '<p class="text-gray-400 text-center">Kunde inte ladda uppdrag</p>';
    return;
  }

  missionInfo.innerHTML = `
    <h3 class="text-xl font-bold text-blue-300 mb-2">${mission.name}</h3>
    <p class="text-gray-300 mb-3">${mission.description}</p>
    <div class="text-sm">
      <span class="text-gray-400">Svårighetsgrad:</span> 
      <span class="text-yellow-400">${mission.difficulty || 'Okänd'}</span>
    </div>
    <div class="text-sm mt-2">
      <span class="text-gray-400">Kommandon:</span> 
      <span class="text-green-400">${mission.commands.length} st</span>
    </div>
    <div class="mt-3 p-2 bg-gray-900 rounded font-mono text-xs overflow-x-auto">
      ${mission.commands.join(' → ')}
    </div>
  `;

  currentMission = mission;
  executeBtn.disabled = false;
}


// === Event Listeners ===

document.getElementById('mission-1-btn').addEventListener('click', async () => {
  const mission = await fetchMission(1);
  displayMission(mission);
});

document.getElementById('mission-2-btn').addEventListener('click', async () => {
  const mission = await fetchMission(2);
  displayMission(mission);
});

document.getElementById('mission-3-btn').addEventListener('click', async () => {
  const mission = await fetchMission(3);
  displayMission(mission);
});

randomMissionBtn.addEventListener('click', async () => {
  const randomNum = Math.floor(Math.random() * 3) + 1;
  const mission = await fetchMission(randomNum);
  displayMission(mission);
});

executeBtn.addEventListener('click', () => {
  if (currentMission && currentMission.commands) {
    executeCommands(currentMission.commands);
  }
});

stopBtn.addEventListener('click', () => {
  isExecuting = false;
  robotElement.classList.remove('executing');
});

resetBtn.addEventListener('click', () => {
  robot.reset();
  updateUI();
  updateProgress(0, 0);
});


// === Init ===
function init() {
  console.log('🚀 Initialiserar Grid-Bot Navigator - Nivå 3...');
  createGrid();
  createRobot();
  updateUI();
  console.log('✅ Redo för uppdrag!');
}

init();