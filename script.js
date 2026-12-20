const teams = [
  { code: "RCB", name: "Royal Challengers Bengaluru", short: "Bengaluru", color: "#e3313d", city: "Bengaluru" },
  { code: "PBKS", name: "Punjab Kings", short: "Punjab", color: "#ed3349", city: "Punjab" },
  { code: "GT", name: "Gujarat Titans", short: "Gujarat", color: "#5b9dd9", city: "Ahmedabad" },
  { code: "MI", name: "Mumbai Indians", short: "Mumbai", color: "#39a9e8", city: "Mumbai" },
  { code: "DC", name: "Delhi Capitals", short: "Delhi", color: "#e64c54", city: "Delhi" },
  { code: "SRH", name: "Sunrisers Hyderabad", short: "Hyderabad", color: "#f18438", city: "Hyderabad" },
  { code: "LSG", name: "Lucknow Super Giants", short: "Lucknow", color: "#46b6bd", city: "Lucknow" },
  { code: "KKR", name: "Kolkata Knight Riders", short: "Kolkata", color: "#a278d6", city: "Kolkata" },
  { code: "RR", name: "Rajasthan Royals", short: "Rajasthan", color: "#ed78ad", city: "Jaipur" },
  { code: "CSK", name: "Chennai Super Kings", short: "Chennai", color: "#e8bb38", city: "Chennai" }
];

const standings = [
  { code: "PBKS", played: 14, won: 9, lost: 4, nrr: "+0.372", points: 19, form: "WLWWW" },
  { code: "RCB", played: 14, won: 9, lost: 4, nrr: "+0.301", points: 19, form: "WWLWW" },
  { code: "GT", played: 14, won: 9, lost: 5, nrr: "+0.254", points: 18, form: "LWWLW" },
  { code: "MI", played: 14, won: 8, lost: 6, nrr: "+1.142", points: 16, form: "WWLWL" },
  { code: "DC", played: 14, won: 7, lost: 6, nrr: "+0.011", points: 15, form: "LLWWW" },
  { code: "SRH", played: 14, won: 6, lost: 7, nrr: "-0.241", points: 13, form: "WLWLW" },
  { code: "LSG", played: 14, won: 6, lost: 8, nrr: "-0.376", points: 12, form: "LWWLL" },
  { code: "KKR", played: 14, won: 5, lost: 7, nrr: "-0.305", points: 12, form: "WLWLL" },
  { code: "RR", played: 14, won: 4, lost: 10, nrr: "-0.549", points: 8, form: "LLWLL" },
  { code: "CSK", played: 14, won: 4, lost: 10, nrr: "-0.647", points: 8, form: "LWLLL" }
];

const matches = [
  { date: "03 JUN 2025", stage: "FINAL · AHMEDABAD", home: "RCB", away: "PBKS", score: "190/9 · 184/7", category: "final", note: "Royal Challengers Bengaluru won by 6 runs" },
  { date: "01 JUN 2025", stage: "QUALIFIER 2 · AHMEDABAD", home: "PBKS", away: "MI", score: "203/5 · 203/6", category: "playoffs", note: "Punjab Kings won by 5 wickets" },
  { date: "30 MAY 2025", stage: "QUALIFIER 1 · NEW CHANDIGARH", home: "PBKS", away: "RCB", score: "101/2 · 106/2", category: "playoffs", note: "Royal Challengers Bengaluru won by 8 wickets" },
  { date: "29 MAY 2025", stage: "ELIMINATOR · NEW CHANDIGARH", home: "MI", away: "GT", score: "228/5 · 208/6", category: "playoffs", note: "Mumbai Indians won by 20 runs" }
];

const teamByCode = Object.fromEntries(teams.map(team => [team.code, team]));
const badge = code => `<span class="team-badge" style="--team-color:${teamByCode[code].color}" aria-label="${teamByCode[code].name}">${code}</span>`;

document.querySelector("#standings-body").innerHTML = standings.map((row, index) => {
  const team = teamByCode[row.code];
  const positionClass = row.code === "RCB" ? "champion" : index < 4 ? "playoff" : "";
  const form = row.form.split("").map(result => `<span class="${result === "W" ? "win" : "loss"}">${result}</span>`).join("");
  return `<tr>
    <td class="position ${positionClass}">${String(index + 1).padStart(2, "0")}</td>
    <td><div class="team-cell">${badge(team.code)}<span>${team.name}<small>${team.short}</small></span></div></td>
    <td>${row.played}</td><td>${row.won}</td><td>${row.lost}</td><td>${row.nrr}</td>
    <td class="points">${row.points}</td><td><div class="form" aria-label="Recent form: ${row.form.split("").join(", ")}">${form}</div></td>
  </tr>`;
}).join("");

const teamGrid = document.querySelector("#team-grid");
const teamEmpty = document.querySelector("#team-empty");
function renderTeams(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = teams.filter(team => `${team.name} ${team.code} ${team.city}`.toLowerCase().includes(normalized));
  teamGrid.innerHTML = filtered.map(team => `
    <article class="team-card" style="--team-color:${team.color}">
      ${badge(team.code)}
      <div><strong>${team.name}</strong><small>${team.city}</small></div>
    </article>`).join("");
  teamEmpty.hidden = filtered.length !== 0;
}
renderTeams();
document.querySelector("#team-search").addEventListener("input", event => renderTeams(event.target.value));

const matchGrid = document.querySelector("#match-grid");
const matchEmpty = document.querySelector("#match-empty");
function renderMatches(filter = "all") {
  const filtered = matches.filter(match => filter === "all" || match.category === filter);
  matchGrid.innerHTML = filtered.map(match => `
    <article class="match-card">
      <div class="match-meta"><span>${match.date} · ${match.stage}</span><span class="match-status">RESULT</span></div>
      <div class="match-teams">
        <div class="match-side">${badge(match.home)}<span>${teamByCode[match.home].short}</span></div>
        <div class="match-score">${match.score}</div>
        <div class="match-side">${badge(match.away)}<span>${teamByCode[match.away].short}</span></div>
      </div>
      <div class="match-note">${match.note}</div>
    </article>`).join("");
  matchEmpty.hidden = filtered.length !== 0;
}
renderMatches();
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-button.active").classList.remove("active");
    button.classList.add("active");
    renderMatches(button.dataset.filter);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#team-search").focus();
  }
  if (event.key === "Escape") document.querySelector("#team-search").blur();
});
