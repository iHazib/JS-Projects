let team1 = document.querySelector("#team1");
let team2 = document.querySelector("#team2");
let team1list = document.querySelector("#team1list");
let team2list = document.querySelector("#team2list");

team1list.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    team1.innerText = e.target.dataset.team;
    const style = getComputedStyle(e.target);
    team1.style.backgroundColor = style.backgroundColor;
    team1.style.color = style.color;
  }
});
team2list.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    team2.innerText = e.target.dataset.team;
    const style = getComputedStyle(e.target);
    team2.style.backgroundColor = style.backgroundColor;
    team2.style.color = style.color;
  }
});

let t1score = document.querySelector("#t1score");
let t2score = document.querySelector("#t2score");
let inct1score = document.querySelector("#inct1score");
let inct2score = document.querySelector("#inct2score");

let a = 0;
let b = 0;

inct1score.onclick = () => {
  if (team1.innerText === "T1" || team2.innerText === "T2") {
    alert("PLEASE ADD BOTH TEAMS FIRST TO DO SCORING");
    return;
  }
  a++;
  t1score.innerText = a;
};
inct2score.onclick = () => {
  if (team1.innerText === "T1" || team2.innerText === "T2") {
    alert("PLEASE ADD BOTH TEAMS FIRST TO DO SCORING");
    return;
  }
  b++;
  t2score.innerText = b;
};

let leaderboard = {
  Germany: { MP: 0, W: 0, D: 0, L: 0, PTS: 0 },
  England: { MP: 0, W: 0, D: 0, L: 0, PTS: 0 },
  Brazil: { MP: 0, W: 0, D: 0, L: 0, PTS: 0 },
  Argentina: { MP: 0, W: 0, D: 0, L: 0, PTS: 0 },
  Spain: { MP: 0, W: 0, D: 0, L: 0, PTS: 0 }
};

document.querySelector("#saveMatch").onclick = () => {
  const t1 = team1.innerText;
  const t2 = team2.innerText;
  const score1 = parseInt(t1score.innerText);
  const score2 = parseInt(t2score.innerText);

  if (t1 === "T1" || t2 === "T2") {
    alert("Select both teams before saving match.");
    return;
  }

  if (t1 === t2) {
    alert("Both teams cannot be the same!");
    return;
  }

  leaderboard[t1].MP++;
  leaderboard[t2].MP++;

  if (score1 > score2) {
    leaderboard[t1].W++;
    leaderboard[t1].PTS += 3;
    leaderboard[t2].L++;
  } else if (score1 === score2) {
    leaderboard[t1].D++;
    leaderboard[t2].D++;
    leaderboard[t1].PTS += 1;
    leaderboard[t2].PTS += 1;
  } else {
    leaderboard[t2].W++;
    leaderboard[t2].PTS += 3;
    leaderboard[t1].L++;
  }

  updateLeaderboardDisplay();

  team1.innerText = "T1";
  team2.innerText = "T2";
  t1score.innerText = "0";
  t2score.innerText = "0";
  a = 0;
  b = 0;
  team1.style.backgroundColor = "";
  team1.style.color = "";
  team2.style.backgroundColor = "";
  team2.style.color = "";
};

let resetScore = document.querySelector("#resetScore");
resetScore.onclick = () => {
    t1score.innerText = "0";
    t2score.innerText = "0";
    a = 0;
    b = 0;
};



function updateLeaderboardDisplay() {
  const tbody = document.querySelector("#leaderboard tbody");
  tbody.innerHTML = "";

  const teamsArray = Object.entries(leaderboard).filter(([_, stats]) => stats.MP > 0);

  teamsArray.sort((a, b) => {
    if (b[1].PTS !== a[1].PTS) return b[1].PTS - a[1].PTS;
    return b[1].W - a[1].W;
  });

  teamsArray.forEach(([team, stats], index) => {
    let rowClass = "";
    if (index === 0) rowClass = "first";
    else if (index === 1) rowClass = "second";
    else if (index === 2) rowClass = "third";

    tbody.innerHTML += `
      <tr class="${rowClass}">
        <td>${team}</td>
        <td>${stats.MP}</td>
        <td>${stats.W}</td>
        <td>${stats.D}</td>
        <td>${stats.L}</td>
        <td>${stats.PTS}</td>
      </tr>
    `;
  });
}
