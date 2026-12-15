const bossMenuContainer = document.querySelector("#boss-menu-container");
const amountInput = document.querySelector("#AmountOfBosses");
const RollButton = document.querySelector("#RollButton");
const HardModeButton = document.querySelector("#HardModeButton");
const ProbabilitiesButton = document.querySelector("#probabilities-button");
const ProbabilitiesMenu = document.querySelector("#probabilities-menu");
ProbabilitiesMenu.hidden = true;
const ProbabilitiesList = document.querySelector("#probabilities-list");
const goodStarImage = "GoodStar.png";
const evilStarImage = "EvilStar.png";
var HardMode = false;
const easyBosses = [
    // Hollow Knight
    { name: "Hollow Knight", difficulty: 4, probability: 1, game: "Hollow Knight", color: "#000000" },
    { name: "Hornet", difficulty: 3, probability: 1, game: "Hollow Knight", color: "#C62828" },
    { name: "Radiance", difficulty: 5, probability: 1, game: "Hollow Knight", color: "#FFF176" },
    { name: "Pure Vessel", difficulty: 5, probability: 1, game: "Hollow Knight", color: "#E0E0E0" },
    { name: "Nightmare King Grimm", difficulty: 5, probability: 1, game: "Hollow Knight", color: "#B71C1C" },
    { name: "Dung Defender", difficulty: 2, probability: 1, game: "Hollow Knight", color: "#795548" },
    { name: "Mantis Lords", difficulty: 3, probability: 1, game: "Hollow Knight", color: "#9C27B0" },
    { name: "Broken Vessel", difficulty: 3, probability: 1, game: "Hollow Knight", color: "#607D8B" },
    { name: "Nosk", difficulty: 3, probability: 1, game: "Hollow Knight", color: "#8D6E63" },
    { name: "Soul Master", difficulty: 3, probability: 1, game: "Hollow Knight", color: "#673AB7" },

    // Dark Souls
    { name: "Ornstein and Smough", difficulty: 5, probability: 1, game: "Dark Souls", color: "#FFD700" },
    { name: "Artorias", difficulty: 4, probability: 1, game: "Dark Souls", color: "#263238" },
    { name: "Manus", difficulty: 5, probability: 1, game: "Dark Souls", color: "#311B92" },
    { name: "Gwyn", difficulty: 4, probability: 1, game: "Dark Souls", color: "#FF8F00" },
    { name: "Sif", difficulty: 3, probability: 1, game: "Dark Souls", color: "#78909C" },
    { name: "Nito", difficulty: 3, probability: 1, game: "Dark Souls", color: "#424242" },
    { name: "Quelaag", difficulty: 3, probability: 1, game: "Dark Souls", color: "#D84315" },
    { name: "Kalameet", difficulty: 5, probability: 1, game: "Dark Souls", color: "#B71C1C" },
    { name: "Nameless King", difficulty: 5, probability: 1, game: "Dark Souls III", color: "#1565C0" },
    { name: "Soul of Cinder", difficulty: 4, probability: 1, game: "Dark Souls III", color: "#FF5722" },

    // Elden Ring
    { name: "Malenia", difficulty: 5, probability: 1, game: "Elden Ring", color: "#C62828" },
    { name: "Radahn", difficulty: 5, probability: 1, game: "Elden Ring", color: "#B71C1C" },
    { name: "Godrick the Grafted", difficulty: 3, probability: 1, game: "Elden Ring", color: "#8D6E63" },
    { name: "Rennala", difficulty: 3, probability: 1, game: "Elden Ring", color: "#3949AB" },
    { name: "Mohg", difficulty: 5, probability: 1, game: "Elden Ring", color: "#880E4F" },
    { name: "Rykard", difficulty: 4, probability: 1, game: "Elden Ring", color: "#E65100" },
    { name: "Maliketh", difficulty: 5, probability: 1, game: "Elden Ring", color: "#212121" },
    { name: "Godfrey", difficulty: 4, probability: 1, game: "Elden Ring", color: "#D4AF37" },
    { name: "Morgott", difficulty: 4, probability: 1, game: "Elden Ring", color: "#A1887F" },
    { name: "Fire Giant", difficulty: 4, probability: 1, game: "Elden Ring", color: "#FF5722" },
    { name: "Placidusax", difficulty: 5, probability: 1, game: "Elden Ring", color: "#546E7A" },
    { name: "Messmer", difficulty: 5, probability: 1, game: "Elden Ring: Shadow of the Erdtree", color: "#D32F2F" },
    { name: "Promised Consort Radahn", difficulty: 5, probability: 1, game: "Elden Ring: Shadow of the Erdtree", color: "#FFB300" },

    // Terraria
    { name: "Eye of Cthulhu", difficulty: 2, probability: 1, game: "Terraria", color: "#D32F2F" },
    { name: "King Slime", difficulty: 1, probability: 1, game: "Terraria", color: "#42A5F5" },
    { name: "Skeletron", difficulty: 3, probability: 1, game: "Terraria", color: "#BDBDBD" },
    { name: "Wall of Flesh", difficulty: 4, probability: 1, game: "Terraria", color: "#8E0000" },
    { name: "The Destroyer", difficulty: 3, probability: 1, game: "Terraria", color: "#388E3C" },
    { name: "Skeletron Prime", difficulty: 4, probability: 1, game: "Terraria", color: "#78909C" },
    { name: "Plantera", difficulty: 4, probability: 1, game: "Terraria", color: "#4CAF50" },
    { name: "Golem", difficulty: 3, probability: 1, game: "Terraria", color: "#FF9800" },
    { name: "Duke Fishron", difficulty: 5, probability: 1, game: "Terraria", color: "#00BCD4" },
    { name: "Moon Lord", difficulty: 5, probability: 1, game: "Terraria", color: "#7986CB" },
    { name: "Empress of Light", difficulty: 5, probability: 1, game: "Terraria", color: "#FFF59D" },

    // Minecraft
    { name: "Ender Dragon", difficulty: 3, probability: 1, game: "Minecraft", color: "#4527A0" },
    { name: "Wither", difficulty: 4, probability: 1, game: "Minecraft", color: "#424242" },
    { name: "Elder Guardian", difficulty: 3, probability: 1, game: "Minecraft", color: "#26A69A" },
    { name: "Warden", difficulty: 5, probability: 1, game: "Minecraft", color: "#00695C" },

    // Zelda
    { name: "Ganon", difficulty: 4, probability: 1, game: "The Legend of Zelda", color: "#8E0000" },
    { name: "Ganondorf", difficulty: 5, probability: 1, game: "The Legend of Zelda", color: "#7B1FA2" },
    { name: "Calamity Ganon", difficulty: 4, probability: 1, game: "Breath of the Wild", color: "#D50000" },
    { name: "Dark Beast Ganon", difficulty: 3, probability: 1, game: "Breath of the Wild", color: "#880E4F" },
    { name: "Majora", difficulty: 4, probability: 1, game: "Majora's Mask", color: "#9C27B0" },
    { name: "Ghirahim", difficulty: 3, probability: 1, game: "Skyward Sword", color: "#E53935" },

    // Cuphead
    { name: "The Devil", difficulty: 5, probability: 1, game: "Cuphead", color: "#B71C1C" },
    { name: "King Dice", difficulty: 4, probability: 1, game: "Cuphead", color: "#FDD835" },
    { name: "Cagney Carnation", difficulty: 3, probability: 1, game: "Cuphead", color: "#43A047" },
    { name: "Dr. Kahl's Robot", difficulty: 5, probability: 1, game: "Cuphead", color: "#90A4AE" },
    { name: "Grim Matchstick", difficulty: 4, probability: 1, game: "Cuphead", color: "#FF7043" },
    { name: "The Phantom Express", difficulty: 4, probability: 1, game: "Cuphead", color: "#78909C" },
    { name: "Glumstone the Giant", difficulty: 4, probability: 1, game: "Cuphead: The Delicious Last Course", color: "#795548" },

    // Undertale
    { name: "Sans", difficulty: 5, probability: 1, game: "Undertale", color: "#64B5F6" },
    { name: "Undyne the Undying", difficulty: 5, probability: 1, game: "Undertale", color: "#1565C0" },
    { name: "Asgore", difficulty: 3, probability: 1, game: "Undertale", color: "#FF9800" },
    { name: "Omega Flowey", difficulty: 4, probability: 1, game: "Undertale", color: "#8BC34A" },
    { name: "Asriel Dreemurr", difficulty: 4, probability: 1, game: "Undertale", color: "#FFF176" },

    // Super Mario
    { name: "Bowser", difficulty: 3, probability: 1, game: "Super Mario", color: "#4CAF50" },
    { name: "King Boo", difficulty: 3, probability: 1, game: "Super Mario", color: "#EEEEEE" },
    { name: "King Bob-omb", difficulty: 2, probability: 1, game: "Super Mario 64", color: "#424242" },
    { name: "Petey Piranha", difficulty: 2, probability: 1, game: "Super Mario Sunshine", color: "#66BB6A" },
    { name: "Dimentio", difficulty: 4, probability: 1, game: "Super Paper Mario", color: "#7E57C2" },

    // Sonic
    { name: "Dr. Eggman", difficulty: 2, probability: 1, game: "Sonic the Hedgehog", color: "#E53935" },
    { name: "Metal Sonic", difficulty: 3, probability: 1, game: "Sonic the Hedgehog", color: "#42A5F5" },
    { name: "Shadow the Hedgehog", difficulty: 4, probability: 1, game: "Sonic the Hedgehog", color: "#212121" },
    { name: "Perfect Chaos", difficulty: 4, probability: 1, game: "Sonic Adventure", color: "#00ACC1" },
    { name: "Solaris", difficulty: 5, probability: 1, game: "Sonic the Hedgehog (2006)", color: "#FFCA28" },

    // God of War
    { name: "Baldur", difficulty: 4, probability: 1, game: "God of War (2018)", color: "#64B5F6" },
    { name: "Thor", difficulty: 5, probability: 1, game: "God of War Ragnarök", color: "#78909C" },
    { name: "Odin", difficulty: 4, probability: 1, game: "God of War Ragnarök", color: "#512DA8" },
    { name: "Sigrun", difficulty: 5, probability: 1, game: "God of War (2018)", color: "#FFD54F" },
    { name: "Valkyrie Queen Gna", difficulty: 5, probability: 1, game: "God of War Ragnarök", color: "#E0B0FF" },

    // Other iconic bosses
    { name: "Sephiroth", difficulty: 5, probability: 1, game: "Final Fantasy VII", color: "#E0E0E0" },
    { name: "Kefka", difficulty: 4, probability: 1, game: "Final Fantasy VI", color: "#9C27B0" },
    { name: "Pyramid Head", difficulty: 4, probability: 1, game: "Silent Hill 2", color: "#B71C1C" },
    { name: "Nemesis", difficulty: 4, probability: 1, game: "Resident Evil 3", color: "#795548" },
    { name: "Albert Wesker", difficulty: 4, probability: 1, game: "Resident Evil 5", color: "#212121" },
    { name: "Psycho Mantis", difficulty: 3, probability: 1, game: "Metal Gear Solid", color: "#9C27B0" },
    { name: "GLaDOS", difficulty: 2, probability: 1, game: "Portal", color: "#EEEEEE" },
    { name: "Handsome Jack", difficulty: 3, probability: 1, game: "Borderlands 2", color: "#FFCA28" },
    { name: "The Lich King", difficulty: 5, probability: 1, game: "World of Warcraft", color: "#42A5F5" },
    { name: "Alduin", difficulty: 4, probability: 1, game: "The Elder Scrolls V: Skyrim", color: "#424242" },
    { name: "Kraid", difficulty: 3, probability: 1, game: "Metroid", color: "#689F38" },
    { name: "Ridley", difficulty: 4, probability: 1, game: "Metroid", color: "#7B1FA2" },
    { name: "Mother Brain", difficulty: 4, probability: 1, game: "Metroid", color: "#EC407A" }
];
const hardBosses = [
    { name: "Matthew", difficulty: 5, probability: 99, game: "Unknown", color: "#7d1597" },
    { name: "Tyler", difficulty: 3, probability: 1, game: "Unknown", color: "#0a729b" },
    { name: "Sam", difficulty: 20, probability: 0.1, game: "Unknown", color: "#03a003" }
];
var currentBosses = easyBosses;

function getRandomBoss() {
  const totalProbability = currentBosses.reduce((total, boss) => total + boss.probability, 0);
  if (totalProbability <= 0) {
    return null;
  }

  let randomValue = Math.random() * totalProbability;
  for (const boss of currentBosses) {
    randomValue -= boss.probability;
    if (randomValue < 0) {
      return boss;
    }
  }
  return currentBosses[currentBosses.length - 1];
}

function renderMenus() {
  const menuCount = Number(amountInput.value);
  bossMenuContainer.replaceChildren();

  for (let index = 1; index <= menuCount; index++) {
    const menu = document.createElement("div");
    menu.className = "boss-panel";

    menu.innerHTML = `
      <label class="boss-label">Boss ${index}</label>
      <label id="boss-name-${index}" class="boss-name">________</label>
      <label id="boss-game-${index}" class="boss-game"></label>
      <div id="boss-stars-${index}" class="boss-stars"></div>
    `;

    bossMenuContainer.appendChild(menu);
  }

  console.log(menuCount);
}

function renderProbabilities() {
    ProbabilitiesList.replaceChildren();
    currentBosses.forEach((boss, index) => {
        const row = document.createElement("div");
        row.className = "probability-row";
        const label = document.createElement("label");
        label.textContent = boss.name + ":";
        const probabilityInput = document.createElement("input");
        probabilityInput.type = "number";
        probabilityInput.min = "0";
        probabilityInput.step = "any";
        probabilityInput.value = boss.probability;
        probabilityInput.addEventListener("change", () => {
        boss.probability = Math.max(0, Number(probabilityInput.value));
        probabilityInput.value = boss.probability;
        });
        row.append(label, probabilityInput);
        ProbabilitiesList.appendChild(row);
    });
}


RollButton.addEventListener("click", () => {
  const menuCount = Number(amountInput.value);
  for (let index = 1; index <= menuCount; index++) {
    const menuLabel = document.querySelector(`#boss-name-${index}`);
    const selectedBoss = getRandomBoss();
    const gameLabel = document.querySelector(`#boss-game-${index}`);
    const starsContainer = document.querySelector(`#boss-stars-${index}`);
    starsContainer.replaceChildren();

    if (selectedBoss) {
      menuLabel.textContent = selectedBoss.name;
      menuLabel.style.color = selectedBoss.color;
      gameLabel.textContent = selectedBoss.game;

      for (let starIndex = 0; starIndex < selectedBoss.difficulty; starIndex++) {
        const star = document.createElement("img");
        star.src = HardMode ? evilStarImage : goodStarImage;
        star.alt = "Difficulty star";
        star.className = "boss-star";
        starsContainer.appendChild(star);
      }
    }
    else {
      menuLabel.textContent = "Null";
      gameLabel.textContent = "";
    }
  }
});

ProbabilitiesButton.addEventListener("click", () => {
  ProbabilitiesMenu.hidden = !ProbabilitiesMenu.hidden;
});

HardModeButton.addEventListener("click", () => {
  HardMode = !HardMode;
  HardModeButton.textContent = HardMode ? "Normal Mode" : "Hard Mode";
  document.body.style.backgroundColor = HardMode ? "#ff5100": "#20242b";
  currentBosses = HardMode ? hardBosses : easyBosses;
  renderProbabilities()
});

amountInput.addEventListener("change", () => {
  const enteredValue = Number(amountInput.value);
  const safeValue = Number.isFinite(enteredValue)
    ? Math.round(enteredValue)
    : 1;
  amountInput.value = Math.min(20, Math.max(1, safeValue));
  renderMenus();
});

renderMenus();
renderProbabilities()