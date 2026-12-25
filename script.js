
/* =========================================
   WORDO - COMPLETE GAME SYSTEM
   LEVEL 1: ANIMAL KINGDOM
   LEVEL 2: COUNTRIES OF THE WORLD
========================================= */


/* =========================================
   1. DIAMONDS
========================================= */

let diamonds = Number(localStorage.getItem("wordoDiamonds"));

const startingBonusClaimed =
    localStorage.getItem("wordoStartingBonusClaimed") === "yes";

const startingFixApplied =
    localStorage.getItem("wordo60StartingFixApplied") === "yes";

if (!startingBonusClaimed) {
    diamonds = 60;
    localStorage.setItem("wordoStartingBonusClaimed", "yes");
} else if (!startingFixApplied) {
    if (!Number.isFinite(diamonds) || diamonds < 60) {
        diamonds = 60;
    }

    localStorage.setItem("wordo60StartingFixApplied", "yes");
} else if (!Number.isFinite(diamonds) || diamonds < 0) {
    diamonds = 0;
}

localStorage.setItem("wordoDiamonds", String(diamonds));


function saveDiamonds() {
    localStorage.setItem("wordoDiamonds", String(diamonds));
    updateDiamondDisplay();
}


function updateDiamondDisplay() {
    document.getElementById("diamonds").textContent = diamonds;
    document.getElementById("gameDiamonds").textContent = diamonds;
}


function addDiamonds(amount) {
    diamonds += amount;
    saveDiamonds();
    showDiamondEffect();
}


function spendDiamonds(amount) {
    if (diamonds < amount) {
        showHintMessage("Not enough diamonds! 💎");
        return false;
    }

    diamonds -= amount;
    saveDiamonds();
    return true;
}


/* =========================================
   2. GAME LEVELS
========================================= */

const levels = {

    1: {
        title: "Level 1 - Animal Kingdom",
        topic: "ANIMALS",
        description: "Discover animals from A to Z!",
        character: "🐾",
        threshold: 24,
        letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
        introSymbol: "🌿",
        introTitle: "WELCOME TO THE JUNGLE!",
        introDescription: "Explore the wild world of animals. Can you discover them all?",
        introImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
        completionImage: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=80",

        answers: {
            A: ["aardvark", "alligator", "alpaca", "anaconda", "angelfish", "ant", "anteater", "antelope", "ape", "armadillo", "albatross", "axolotl"],
            B: ["baboon", "badger", "barracuda", "bat", "bear", "beaver", "bee", "beetle", "bison", "boar", "buffalo", "butterfly"],
            C: ["camel", "capybara", "caribou", "cat", "caterpillar", "chameleon", "cheetah", "chimpanzee", "chipmunk", "cobra", "cougar", "crocodile"],
            D: ["deer", "dog", "dolphin", "donkey", "dingo", "duck", "dove", "dragonfly", "dormouse", "dromedary", "dik dik", "damselfly"],
            E: ["eagle", "earthworm", "echidna", "eel", "egret", "elephant", "elk", "emu", "ermine", "elephant seal", "electric eel", "eider"],
            F: ["falcon", "ferret", "finch", "firefly", "fish", "flamingo", "flea", "fly", "fox", "frog", "fossa", "fennec fox"],
            G: ["gazelle", "gecko", "gerbil", "gibbon", "giraffe", "goat", "goldfish", "goose", "gorilla", "grasshopper", "grouse", "guppy"],
            H: ["hamster", "hare", "hawk", "hedgehog", "heron", "herring", "hippopotamus", "horse", "hummingbird", "hyena", "hornet", "hermit crab"],
            I: ["ibis", "iguana", "impala", "indri", "inchworm", "isopod", "indian elephant", "indian rhinoceros", "indian cobra", "indian peafowl", "iberian lynx", "irrawaddy dolphin"],
            J: ["jackal", "jaguar", "jay", "jellyfish", "jerboa", "jackrabbit", "jumping spider", "japanese macaque", "javan rhinoceros", "jaguarundi", "junco", "javelina"],
            K: ["kangaroo", "koala", "kingfisher", "kiwi", "kookaburra", "krill", "kudu", "katydid", "killifish", "kinkajou", "komodo dragon", "kestrel"],
            L: ["lamb", "lemur", "leopard", "lion", "lizard", "llama", "lobster", "locust", "loon", "lynx", "ladybug", "lemming"],
            M: ["macaw", "magpie", "manatee", "mandrill", "meerkat", "mink", "mole", "mongoose", "monitor lizard", "monkey", "moose", "mouse"],
            N: ["narwhal", "nautilus", "newt", "nightingale", "numbat", "nurse shark", "nudibranch", "nuthatch", "nene", "nile crocodile", "norwegian rat", "north american beaver"],
            O: ["ocelot", "octopus", "okapi", "opossum", "orangutan", "orca", "ostrich", "otter", "owl", "oyster", "ox", "oarfish"],
            P: ["panda", "pangolin", "panther", "parrot", "peacock", "pelican", "penguin", "pheasant", "pig", "pigeon", "piranha", "platypus"],
            Q: ["quail", "quokka", "quoll", "quetzal", "queen angelfish", "queen snake", "queensland grouper", "quahog", "quaker parrot", "quillback", "queen conch", "quagga"],
            R: ["rabbit", "raccoon", "ram", "rat", "rattlesnake", "raven", "reindeer", "rhinoceros", "robin", "rooster", "red panda", "red fox"],
            S: ["salamander", "salmon", "sardine", "scorpion", "seahorse", "seal", "shark", "sheep", "skunk", "sloth", "snake", "squirrel"],
            T: ["tapir", "tarantula", "tiger", "toad", "tortoise", "toucan", "trout", "turkey", "turtle", "tuna", "termite", "tick"],
            U: ["uakari", "umbrella bird", "urial", "uromastyx", "unicornfish", "urchin", "unau", "uinta ground squirrel", "uganda kob", "ugandan red colobus", "upland sandpiper", "ulysses butterfly"],
            V: ["vampire bat", "vaquita", "vicuna", "viper", "vole", "vulture", "vervet monkey", "vampire squid", "velvet worm", "vanga", "vine snake", "visayan warty pig"],
            W: ["walrus", "wallaby", "weasel", "whale", "wildebeest", "wolf", "wombat", "woodpecker", "worm", "wren", "water buffalo", "wild boar"],
            X: ["x ray tetra", "xenopus", "xerus", "xantus hummingbird", "xantus murrelet", "xantus leaf toed gecko", "xingu river ray", "xingu corydoras", "xanthippes shrew", "xoloitzcuintli", "xeme", "xanthic sargo"],
            Y: ["yak", "yellowjacket", "yellowfin tuna", "yellow mongoose", "yellow baboon", "yellow perch", "yellow warbler", "yorkshire terrier", "yucatan squirrel", "yuma myotis", "yabby", "yapok"],
            Z: ["zebra", "zebu", "zorilla", "zebra shark", "zebra finch", "zebra mussel", "zander", "zorse", "zokor", "zebra duiker", "zonkey", "zebra pleco"]
        }
    },


    2: {
        title: "Level 2 - Countries of the World",
        topic: "COUNTRIES",
        description: "Travel around the world and discover countries!",
        character: "🌍",
        threshold: 22,
        letters: "ABCDEFGHIJKLMNOPQRSTUVYZ".split(""),
        introSymbol: "🌎",
        introTitle: "EXPLORE THE WORLD!",
        introDescription: "Travel across continents and discover countries around the globe!",
        introImage: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1000&q=80",
        completionImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",

        answers: {
            A: ["afghanistan", "albania", "algeria", "andorra", "angola", "antigua and barbuda", "argentina", "armenia", "australia", "austria", "azerbaijan"],
            B: ["bahamas", "bahrain", "bangladesh", "barbados", "belarus", "belgium", "belize", "benin", "bhutan", "bolivia", "bosnia and herzegovina", "botswana", "brazil", "brunei", "bulgaria", "burkina faso", "burundi"],
            C: ["cabo verde", "cape verde", "cambodia", "cameroon", "canada", "central african republic", "chad", "chile", "china", "colombia", "comoros", "congo", "republic of the congo", "democratic republic of the congo", "dr congo", "costa rica", "cote divoire", "ivory coast", "croatia", "cuba", "cyprus", "czechia", "czech republic"],
            D: ["denmark", "djibouti", "dominica", "dominican republic"],
            E: ["ecuador", "egypt", "el salvador", "equatorial guinea", "eritrea", "estonia", "eswatini", "ethiopia"],
            F: ["fiji", "finland", "france"],
            G: ["gabon", "gambia", "georgia", "germany", "ghana", "greece", "grenada", "guatemala", "guinea", "guinea bissau", "guyana"],
            H: ["haiti", "honduras", "hungary"],
            I: ["iceland", "india", "indonesia", "iran", "iraq", "ireland", "israel", "italy", "ivory coast"],
            J: ["jamaica", "japan", "jordan"],
            K: ["kazakhstan", "kenya", "kiribati", "kuwait", "kyrgyzstan"],
            L: ["laos", "lao", "latvia", "lebanon", "lesotho", "liberia", "libya", "liechtenstein", "lithuania", "luxembourg"],
            M: ["madagascar", "malawi", "malaysia", "maldives", "mali", "malta", "marshall islands", "mauritania", "mauritius", "mexico", "micronesia", "federated states of micronesia", "moldova", "monaco", "mongolia", "montenegro", "morocco", "mozambique", "myanmar"],
            N: ["namibia", "nauru", "nepal", "netherlands", "new zealand", "nicaragua", "niger", "nigeria", "north korea", "democratic peoples republic of korea", "north macedonia", "norway"],
            O: ["oman"],
            P: ["pakistan", "palau", "palestine", "state of palestine", "panama", "papua new guinea", "paraguay", "peru", "philippines", "poland", "portugal"],
            Q: ["qatar"],
            R: ["romania", "russia", "russian federation", "rwanda"],
            S: ["saint kitts and nevis", "saint lucia", "saint vincent and the grenadines", "samoa", "san marino", "sao tome and principe", "saudi arabia", "senegal", "serbia", "seychelles", "sierra leone", "singapore", "slovakia", "slovenia", "solomon islands", "somalia", "south africa", "south korea", "republic of korea", "south sudan", "spain", "sri lanka", "sudan", "suriname", "sweden", "switzerland", "syria"],
            T: ["tajikistan", "tanzania", "united republic of tanzania", "thailand", "timor leste", "east timor", "togo", "tonga", "trinidad and tobago", "tunisia", "turkey", "turkiye", "türkiye", "turkmenistan", "tuvalu"],
            U: ["uganda", "ukraine", "united arab emirates", "uae", "united kingdom", "uk", "united states", "united states of america", "usa", "uruguay", "uzbekistan"],
            V: ["vanuatu", "vatican city", "holy see", "venezuela", "vietnam", "viet nam"],
            Y: ["yemen"],
            Z: ["zambia", "zimbabwe"]
        }
    }

};


/* =========================================
   3. SAVE GAME DATA
========================================= */

let currentLevel = Number(localStorage.getItem("wordoCurrentLevel")) || 1;

if (!levels[currentLevel]) {
    currentLevel = 1;
}

let levelData = {};

function loadLevelData(level) {
    const saved = localStorage.getItem("wordoLevel" + level);

    if (saved) {
        try {
            levelData = JSON.parse(saved);
        } catch {
            levelData = {};
        }
    } else {
        levelData = {};
    }

    if (!Array.isArray(levelData.correct)) levelData.correct = [];
    if (!Array.isArray(levelData.revealed)) levelData.revealed = [];
    if (!levelData.answers || typeof levelData.answers !== "object") {
        levelData.answers = {};
    }

    if (typeof levelData.completed !== "boolean") {
        levelData.completed = false;
    }

    saveLevelData();
}

function saveLevelData() {
    localStorage.setItem(
        "wordoLevel" + currentLevel,
        JSON.stringify(levelData)
    );
}


/* =========================================
   4. HTML ELEMENTS
========================================= */

const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const playButton = document.getElementById("playButton");
const backButton = document.getElementById("backButton");
const alphabetGrid = document.getElementById("alphabetGrid");

const checkAnswersButton = document.getElementById("checkAnswers");
const hintButton = document.getElementById("hintButton");
const nextLevelButton = document.getElementById("nextLevelButton");

const levelIntro = document.getElementById("levelIntro");
const levelCompleteScreen = document.getElementById("levelCompleteScreen");
const playTransition = document.getElementById("playTransition");

const messageCard = document.getElementById("messageCard");


/* =========================================
   5. SOUND EFFECTS
========================================= */

const typingSound = new Audio("typing.mp3");
const resultsSound = new Audio("results.mp3");
const correctSound = new Audio("correct.mp3");

typingSound.volume = 0.35;
resultsSound.volume = 0.6;
correctSound.volume = 0.7;

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

alphabetGrid.addEventListener("input", function(event) {
    if (event.target.tagName === "INPUT") {
        playSound(typingSound);
    }
});


/* =========================================
   6. DISPLAY LEVEL
========================================= */

function displayLevel() {

    const level = levels[currentLevel];

    document.getElementById("levelTitle").textContent = level.title;
    document.getElementById("topicTitle").textContent = level.topic;
    document.getElementById("topicDescription").textContent = level.description;
    document.getElementById("levelCharacter").textContent = level.character;

    document.body.classList.remove("level-one", "level-two");
    document.body.classList.add(
        currentLevel === 1 ? "level-one" : "level-two"
    );

    alphabetGrid.innerHTML = "";

    level.letters.forEach(letter => {

        const row = document.createElement("div");
        row.className = "letter-row";
        row.dataset.letter = letter;

        const badge = document.createElement("div");
        badge.className = "letter-badge";
        badge.textContent = letter;

        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = currentLevel === 1
            ? "Enter an animal..."
            : "Enter a country...";
        input.autocomplete = "off";
        input.dataset.letter = letter;

        if (
            levelData.correct.includes(letter) ||
            levelData.revealed.includes(letter)
        ) {
            input.value = levelData.answers[letter] || getCorrectAnswer(letter);
            input.disabled = true;
            row.classList.add("correct");
        }

        row.appendChild(badge);
        row.appendChild(input);

        alphabetGrid.appendChild(row);
    });

    messageCard.style.display = "none";
    document.getElementById("hintMessage").textContent = "";

    updateProgress();
    updateDiamondDisplay();
}


/* =========================================
   7. ANSWER NORMALIZATION
========================================= */

function normalizeAnswer(answer) {

    return answer
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");
}

function getCorrectAnswer(letter) {
    return levels[currentLevel].answers[letter][0];
}

function isCorrectAnswer(letter, answer) {

    const possibleAnswers = levels[currentLevel].answers[letter] || [];
    const normalized = normalizeAnswer(answer);

    return possibleAnswers.some(option =>
        normalizeAnswer(option) === normalized
    );
}


/* =========================================
   8. CHECK ANSWERS
========================================= */

let wrongCount = 0;

checkAnswersButton.addEventListener("click", checkAnswers);

function checkAnswers() {

    const level = levels[currentLevel];

    let newlyCorrect = 0;
    let incorrect = 0;

    level.letters.forEach(letter => {

        if (
            levelData.correct.includes(letter) ||
            levelData.revealed.includes(letter)
        ) {
            return;
        }

        const input = document.querySelector(
            `.letter-row[data-letter="${letter}"] input`
        );

        if (!input) return;

        const answer = input.value.trim();

        if (!answer) return;

        const row = input.closest(".letter-row");

        if (isCorrectAnswer(letter, answer)) {

            playSound(resultsSound);

            levelData.correct.push(letter);
            levelData.answers[letter] = answer;

            input.value = answer;
            input.disabled = true;

            row.classList.remove("incorrect");
            row.classList.add("correct");

            newlyCorrect++;

        } else {

            row.classList.add("incorrect");
            incorrect++;

        }
    });

    if (newlyCorrect > 0) {
        addDiamonds(newlyCorrect);
    }

    if (incorrect > 0) {
        wrongCount += incorrect;
        document.getElementById("wrongCount").textContent = wrongCount;
    }

    saveLevelData();
    updateProgress();

    const correctCount = levelData.correct.length;

    if (correctCount >= level.threshold) {
        completeLevel();
        return;
    }

    if (newlyCorrect > 0) {
        showHintMessage(
            `Great job! +${newlyCorrect} 💎 Keep going!`
        );
    } else if (incorrect > 0) {
        showHintMessage("Some answers are incorrect. Try again! 💪");
    } else {
        showHintMessage("Enter some answers first! ✨");
    }
}


/* =========================================
   9. PROGRESS
========================================= */

function updateProgress() {

    const level = levels[currentLevel];

    const correct = levelData.correct.length;
    const remaining = Math.max(0, level.threshold - correct);

    document.getElementById("correctCount").textContent = correct;
    document.getElementById("remainingCount").textContent = remaining;
    document.getElementById("wrongCount").textContent = wrongCount;

    document.getElementById("progressText").textContent =
        remaining === 0
            ? "Level completed! Amazing work!"
            : `You need ${remaining} more correct answers to unlock the next level!`;

    const percentage = Math.min(
        100,
        (correct / level.threshold) * 100
    );

    document.getElementById("progressBar").style.width =
        percentage + "%";
}


/* =========================================
   10. HINT SYSTEM
========================================= */

hintButton.addEventListener("click", giveHint);

function giveHint() {

    const level = levels[currentLevel];

    const availableLetters = level.letters.filter(letter =>
        !levelData.correct.includes(letter) &&
        !levelData.revealed.includes(letter)
    );

    if (availableLetters.length === 0) {
        showHintMessage("You have solved everything! ⭐");
        return;
    }

    if (!spendDiamonds(10)) return;

    const letter =
        availableLetters[
            Math.floor(Math.random() * availableLetters.length)
        ];

    const answer = getCorrectAnswer(letter);

    levelData.revealed.push(letter);
    levelData.answers[letter] = answer;

    const input = document.querySelector(
        `.letter-row[data-letter="${letter}"] input`
    );

    if (input) {
        input.value = answer;
        input.disabled = true;
        input.closest(".letter-row").classList.add("correct");
    }

    saveLevelData();
    updateProgress();

    showHintMessage(
        `💡 Hint revealed: ${letter} = ${answer}`
    );

    if (
        levelData.correct.length + levelData.revealed.length >=
        level.threshold
    ) {
        completeLevel();
    }
}

function showHintMessage(message) {
    document.getElementById("hintMessage").textContent = message;
}


/* =========================================
   11. LEVEL COMPLETION
========================================= */

function completeLevel() {

    if (levelData.completed) return;

    levelData.completed = true;
    saveLevelData();

    playSound(correctSound);

    addDiamonds(10);

    document.getElementById("completionTitle").textContent =
        currentLevel === 1
            ? "LEVEL 1 COMPLETED!"
            : "LEVEL 2 COMPLETED!";

    document.getElementById("completionScore").textContent =
        `You discovered ${levelData.correct.length + levelData.revealed.length} correct answers!`;

    document.getElementById("completionImage").src =
        levels[currentLevel].completionImage;

    document.getElementById("diamondReward").textContent =
        "💎 +10 DIAMONDS";

    document.getElementById("continueButton").textContent =
        currentLevel === 1
            ? "UNLOCK LEVEL 2 →"
            : "BACK TO HOME";

    levelCompleteScreen.style.display = "flex";

    createCelebration();
}


/* =========================================
   12. CONTINUE BUTTON
========================================= */

document.getElementById("continueButton").addEventListener(
    "click",
    function () {

        levelCompleteScreen.style.display = "none";

        if (currentLevel === 1) {

            currentLevel = 2;

            localStorage.setItem(
                "wordoCurrentLevel",
                String(currentLevel)
            );

            loadLevelData(currentLevel);
            displayLevel();
            showLevelIntro();

        } else {

            currentLevel = 2;
            localStorage.setItem("wordoCurrentLevel", "2");

            gameScreen.style.display = "none";
            homeScreen.style.display = "flex";

            document.body.classList.remove("level-one", "level-two");
        }
    }
);


/* =========================================
   13. NEXT LEVEL BUTTON
========================================= */

nextLevelButton.addEventListener("click", function () {

    if (currentLevel === 1 && levelData.completed) {
        document.getElementById("continueButton").click();
    }

});


/* =========================================
   14. LEVEL INTRO ANIMATION
========================================= */

function showLevelIntro() {

    const level = levels[currentLevel];

    document.getElementById("introWorldSymbol").textContent =
        level.introSymbol;

    document.getElementById("introTitle").textContent =
        level.introTitle;

    document.getElementById("introDescription").textContent =
        level.introDescription;

    document.getElementById("introImage").src =
        level.introImage;

    levelIntro.style.display = "flex";

    setTimeout(() => {
        levelIntro.style.display = "none";
    }, 2500);
}


/* =========================================
   15. PLAY BUTTON ANIMATION
========================================= */

playButton.addEventListener("click", function () {

    homeScreen.style.display = "none";
    playTransition.style.display = "flex";

    if (musicEnabled && currentMusic.paused) {
        playRandomMusic();
    }

    setTimeout(() => {

        playTransition.style.display = "none";
        gameScreen.style.display = "block";

        loadLevelData(currentLevel);
        displayLevel();
        showLevelIntro();

    }, 1400);
});


/* =========================================
   16. HOME BUTTON
========================================= */

backButton.addEventListener("click", goHome);

document.getElementById("completionHomeButton").addEventListener(
    "click",
    goHome
);

function goHome() {

    levelCompleteScreen.style.display = "none";
    levelIntro.style.display = "none";
    playTransition.style.display = "none";

    gameScreen.style.display = "none";
    homeScreen.style.display = "flex";

    document.body.classList.remove("level-one", "level-two");

    updateDiamondDisplay();
}


/* =========================================
   17. CELEBRATION PARTICLES
========================================= */

function createCelebration() {

    const container =
        document.getElementById("celebrationParticles");

    container.innerHTML = "";

    for (let i = 0; i < 75; i++) {

        const particle = document.createElement("div");

        particle.className = "confetti-piece";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 2 + "s";

        const colors = [
            "#ffe66d",
            "#ff59c7",
            "#45e8ff",
            "#ffffff",
            "#8d40ff",
            "#67ffb1"
        ];

        particle.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(particle);
    }

    setTimeout(() => {
        container.innerHTML = "";
    }, 5000);
}


/* =========================================
   18. DIAMOND ANIMATION
========================================= */

function showDiamondEffect() {

    const container =
        document.getElementById("diamondEffects");

    const particle = document.createElement("div");

    particle.className = "diamond-particle";
    particle.textContent = "💎";

    particle.style.left = "50%";
    particle.style.top = "65%";

    container.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 1600);
}


/* =========================================
   19. FOUR-TRACK MUSIC SYSTEM
========================================= */

const musicTracks = [
    "music1.mp3",
    "music2.mp3",
    "music3.mp3",
    "music4.mp3"
];

let currentMusic = new Audio();
let previousTrack = -1;
let musicEnabled = true;

const musicToggle = document.getElementById("musicToggle");
const musicVolume = document.getElementById("musicVolume");

currentMusic.volume = Number(musicVolume.value);

function playRandomMusic() {

    if (!musicEnabled) return;

    let randomTrack;

    do {
        randomTrack = Math.floor(
            Math.random() * musicTracks.length
        );
    } while (
        musicTracks.length > 1 &&
        randomTrack === previousTrack
    );

    previousTrack = randomTrack;

    currentMusic.src = musicTracks[randomTrack];
    currentMusic.load();

    currentMusic.play().catch(() => {
        musicToggle.textContent = "🔇 MUSIC OFF";
    });
}

currentMusic.addEventListener("ended", function () {
    playRandomMusic();
});

musicVolume.addEventListener("input", function () {
    currentMusic.volume = Number(musicVolume.value);
});

musicToggle.addEventListener("click", function () {

    musicEnabled = !musicEnabled;

    if (musicEnabled) {

        musicToggle.textContent = "🎵 MUSIC ON";

        if (!currentMusic.src || currentMusic.paused) {
            playRandomMusic();
        }

    } else {

        musicToggle.textContent = "🔇 MUSIC OFF";
        currentMusic.pause();

    }
});


/* =========================================
   20. HOME MENU POPUPS
========================================= */

const homePopup = document.getElementById("homePopup");

function showPopup(title, description) {

    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = description;

    homePopup.style.display = "flex";
}

document.getElementById("puzzlesButton").addEventListener(
    "click",
    () => showPopup(
        "🌟 WORDO PUZZLES",
        "Explore exciting word challenges! More puzzle adventures are coming soon."
    )
);

document.getElementById("rewardsButton").addEventListener(
    "click",
    () => showPopup(
        "💎 YOUR REWARDS",
        `You currently have ${diamonds} diamonds! Earn more by discovering correct answers and completing levels.`
    )
);

document.getElementById("aboutButton").addEventListener(
    "click",
    () => showPopup(
        "✨ ABOUT WORDO",
        "WORDO is the ultimate word adventure. Think, discover, play and explore the world one letter at a time!"
    )
);

document.getElementById("closePopup").addEventListener(
    "click",
    () => {
        homePopup.style.display = "none";
    }
);

homePopup.addEventListener("click", function (event) {
    if (event.target === homePopup) {
        homePopup.style.display = "none";
    }
});


/* =========================================
   21. FLOATING LETTERS
========================================= */

function createFloatingLetters() {

    const container =
        document.getElementById("floatingLetters");

    const letters = "WORDOABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let i = 0; i < 20; i++) {

        const span = document.createElement("span");

        span.textContent =
            letters[Math.floor(Math.random() * letters.length)];

        span.style.left = Math.random() * 100 + "%";
        span.style.animationDuration =
            (12 + Math.random() * 18) + "s";

        span.style.animationDelay =
            (Math.random() * 15) + "s";

        span.style.fontSize =
            (25 + Math.random() * 45) + "px";

        container.appendChild(span);
    }
}


/* =========================================
   22. LEVEL SELECT - ADDED FEATURE ONLY
========================================= */

const levelSelectButton = document.createElement("button");

levelSelectButton.textContent = "🌍 LEVEL SELECT";

levelSelectButton.style.cssText = `
    display: block;
    margin: 18px auto;
    padding: 14px 28px;
    border: 1px solid rgba(255,255,255,0.5);
    border-radius: 30px;
    background: linear-gradient(135deg, #7928ca, #ff4ecd);
    color: white;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 5px 20px rgba(150,50,255,0.35);
`;

homeScreen.appendChild(levelSelectButton);


const levelSelectOverlay = document.createElement("div");

levelSelectOverlay.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(10,5,30,0.9);
    backdrop-filter: blur(12px);
    justify-content: center;
    align-items: center;
`;

levelSelectOverlay.innerHTML = `
    <div style="
        background: linear-gradient(145deg,#25104d,#481078);
        padding: 35px;
        border-radius: 25px;
        text-align: center;
        width: min(85%,360px);
        color: white;
        box-shadow: 0 0 40px rgba(180,80,255,0.4);
    ">
        <h2 style="margin-top:0;">🌍 CHOOSE YOUR WORLD</h2>

        <button id="selectLevel1" style="
            display:block;width:100%;padding:16px;margin:15px 0;
            border:0;border-radius:15px;
            background:linear-gradient(135deg,#168b43,#48d477);
            color:white;font-size:16px;font-weight:bold;cursor:pointer;">
            🐾 LEVEL 1 - ANIMALS
        </button>

        <button id="selectLevel2" style="
            display:block;width:100%;padding:16px;margin:15px 0;
            border:0;border-radius:15px;
            background:linear-gradient(135deg,#1674c9,#48c8ff);
            color:white;font-size:16px;font-weight:bold;cursor:pointer;">
            🌎 LEVEL 2 - COUNTRIES
        </button>

        <button id="closeLevelSelect" style="
            margin-top:10px;padding:10px 25px;
            border:1px solid white;border-radius:20px;
            background:transparent;color:white;cursor:pointer;">
            CLOSE
        </button>
    </div>
`;

document.body.appendChild(levelSelectOverlay);


levelSelectButton.addEventListener("click", function () {
    levelSelectOverlay.style.display = "flex";
});


document.getElementById("closeLevelSelect").addEventListener("click", function () {
    levelSelectOverlay.style.display = "none";
});


function selectGameLevel(level) {

    currentLevel = level;

    localStorage.setItem("wordoCurrentLevel", String(level));

    levelSelectOverlay.style.display = "none";

    loadLevelData(currentLevel);

    homeScreen.style.display = "none";
    gameScreen.style.display = "block";

    displayLevel();
    showLevelIntro();
}


document.getElementById("selectLevel1").addEventListener("click", function () {
    selectGameLevel(1);
});


document.getElementById("selectLevel2").addEventListener("click", function () {
    selectGameLevel(2);
});


/* =========================================
   23. INITIALIZE GAME
========================================= */

loadLevelData(currentLevel);

updateDiamondDisplay();

createFloatingLetters();

musicToggle.textContent = "🎵 MUSIC ON";

console.log("WORDO loaded successfully!");
console.log("Current diamonds:", diamonds);
console.log("Current level:", currentLevel);
console.log("Animal answers and country answers loaded.");
console.log("Four-track music system ready.");
console.log("Sound effects ready!");
console.log("Level selection ready!");
