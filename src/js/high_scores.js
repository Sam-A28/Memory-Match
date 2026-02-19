// ------------------------------------------------------------
// High Scores —
// ------------------------------------------------------------

// Bulma
function enableBulmaBurger() {
    const burger = document.querySelector(".navbar-burger");
    if (!burger) return;

    const targetId = burger.dataset.target;
    const target = document.getElementById(targetId);

    burger.addEventListener("click", () => {
        burger.classList.toggle("is-active");
        if (target) target.classList.toggle("is-active");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    enableBulmaBurger();

    const scoresBody = document.getElementById("scores-body");
    if (!scoresBody) return;

    // A) High Scores Data
    const scores = [
        { player: "Ava", moves: 22, time: 58, date: "2026-01-10" },
        { player: "Sam", moves: 24, time: 63, date: "2026-01-18" },
        { player: "John", moves: 26, time: 70, date: "2026-02-02" },
        { player: "BOB", moves: 28, time: 75, date: "2026-02-05" }
    ];

    // B) Populate table dynamically
    scoresBody.innerHTML = "";

    scores.forEach((s, idx) => {
        const tr = document.createElement("tr");

        const tdRank = document.createElement("td");
        tdRank.textContent = String(idx + 1);

        const tdPlayer = document.createElement("td");
        tdPlayer.textContent = s.player;

        const tdMoves = document.createElement("td");
        tdMoves.textContent = String(s.moves);

        const tdTime = document.createElement("td");
        tdTime.textContent = String(s.time);

        const tdDate = document.createElement("td");
        tdDate.textContent = s.date;

        tr.appendChild(tdRank);
        tr.appendChild(tdPlayer);
        tr.appendChild(tdMoves);
        tr.appendChild(tdTime);
        tr.appendChild(tdDate);

        scoresBody.appendChild(tr);
    });
});
