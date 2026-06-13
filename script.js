const peopleList = ["Kami", "Sukage", "Klens"];
const characterList = [
    "Gojo", "Yuji", "Megumi", "Hakari", "Mei Mei", 
    "Naoya", "Nanami", "Yuta", "Higuruma", "Hanami", 
    "Mahito", "Choso", "Todo", "Mechamaru", "Locust Guy", 
    "Yuki", "Charles", "Haruta"
];

function spinRoulette(type) {
    const resultElement = document.getElementById(`${type}-result`);
    const sound = document.getElementById("spin-sound");
    const sukuna = document.getElementById("sukuna-jumpscare");
    const currentList = type === 'people' ? peopleList : characterList;

    sound.currentTime = 0;
    sound.play();
    sukuna.classList.add("jumpscare-active");

    let timer = 0;
    const interval = setInterval(() => {
        const randomName = currentList[Math.floor(Math.random() * currentList.length)];
        resultElement.innerText = randomName;
        timer += 60;

        if (timer >= 2500) {
            clearInterval(interval);
            const winner = currentList[Math.floor(Math.random() * currentList.length)];
            resultElement.innerText = winner;
            resultElement.style.color = "#ff0000";
            resultElement.style.textShadow = "0 0 80px rgba(255, 0, 0, 0.6)";
            sukuna.classList.remove("jumpscare-active");

            setTimeout(() => {
                resultElement.style.color = "";
                resultElement.style.textShadow = "";
            }, 2000);
        }
    }, 60);
}

function resetRoulette() {
    document.getElementById("people-result").innerText = "READY?";
    document.getElementById("character-result").innerText = "READY?";
}

const plushMap = {
    "Sukage": "--crona-speed",
    "Kami": "--kami-speed",  
    "Klens": "--klenz-speed"  
};

const plushClassMap = {
    "Sukage": ".crona",
    "Kami": ".kami",
    "Klens": ".klenz"
};

const plushSpeedVarMap = {
    "Sukage": "--crona-speed",
    "Kami": "--kami-speed",
    "Klens": "--klenz-speed"
};

function updatePlushEnthusiasm(playerName, score) {
    const imgClass = plushClassMap[playerName];
    const speedVar = plushSpeedVarMap[playerName];
    const plushElement = document.querySelector(imgClass);
    
    if (!plushElement) return;

    const newSpeed = Math.max(0.1, 4 - (score * 0.4));
    document.documentElement.style.setProperty(speedVar, `${newSpeed}s`);

    if (score >= 10) {
        plushElement.classList.add("ascended");
        
        const extremeSpeed = Math.max(0.05, 1 - ((score - 10) * 0.05));
        plushElement.style.setProperty('--spin-speed', `${extremeSpeed}s`);
    } else {
        plushElement.classList.remove("ascended");
        plushElement.style.removeProperty('--spin-speed');
    }
}

function buildLeaderboard() {
    const container = document.getElementById("people-leaderboard");
    container.innerHTML = "";

    const players = peopleList.map(name => ({
        name: name,
        score: parseInt(localStorage.getItem(`score_${name}`)) || 0
    }));

    players.sort((a, b) => b.score - a.score);

    let tableHTML = `
        <table class="leaderboard-table">
            <thead>
                <tr>
                    <th>RANK</th>
                    <th>SORCERER</th>
                    <th>POINTS</th>
                </tr>
            </thead>
            <tbody>
    `;

    players.forEach((player, index) => {
        let rankClass = "";
        if (index === 0) rankClass = "rank-1";
        else if (index === 1) rankClass = "rank-2";
        else if (index === 2) rankClass = "rank-3";

        tableHTML += `
            <tr class="lb-row">
                <td class="${rankClass}">#${index + 1}</td>
                <td>${player.name}</td>
                <td>
                    <div class="score-control">
                        <button class="score-btn" onclick="changeScore('${player.name}', -1)">-</button>
                        <span class="score-value">${player.score}</span>
                        <button class="score-btn" onclick="changeScore('${player.name}', 1)">+</button>
                    </div>
                </td>
            </tr>
        `;
        
        updatePlushEnthusiasm(player.name, player.score);
    });

    tableHTML += `</tbody></table>`;
    container.innerHTML = tableHTML;
}

function changeScore(name, amount) {
    let currentScore = parseInt(localStorage.getItem(`score_${name}`)) || 0;

if (currentScore === 6 && amount === 1) {
        const secretVid = document.getElementById("secret-video");
        const nightmareSound = document.getElementById("nightmare");
        
        nightmareSound.currentTime = 0;
        nightmareSound.play();
        secretVid.style.display = "block"; 
        secretVid.currentTime = 0;         
        secretVid.play();                  
        
        secretVid.onended = () => {
            secretVid.style.display = "none";
        };
    }

    let newScore = Math.max(0, currentScore + amount);
    localStorage.setItem(`score_${name}`, newScore);
    
    buildLeaderboard();
}

window.onload = buildLeaderboard;


function saveScore(name, val) {
    const scoreInt = parseInt(val) || 0;
    localStorage.setItem(`score_${name}`, scoreInt);
    updatePlushEnthusiasm(name, scoreInt);
}

function resetLeaderboard() {
    if(confirm("Expunge all records?")) {
        localStorage.clear();
        buildLeaderboard();
    }
}

window.onload = buildLeaderboard;

function plushLeaderboard() {

}