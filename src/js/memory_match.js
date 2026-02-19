// ------------------------------------------------------------
// Memory Match —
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

    const boardEl = document.getElementById("board");
    const movesEl = document.getElementById("moves");
    const matchesEl = document.getElementById("matches");
    const timeEl = document.getElementById("time");
    const totalPairsEl = document.getElementById("total-pairs");
    const messageEl = document.getElementById("message");
    const btnNewGame = document.getElementById("btn-new-game");
    const btnReset = document.getElementById("btn-reset");

    if (!boardEl || !movesEl || !matchesEl || !timeEl || !btnNewGame || !btnReset) return;

    const facesBase = ["🍎", "🍌", "🍇", "🍉", "🍒", "🥝", "🍍", "🍑"]; // 8 pairs
    const TOTAL_PAIRS = 8;

    // Current State
    let currentFaces = [];
    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;

    let moves = 0;
    let matches = 0;

    let seconds = 0;
    let timerId = null;

    totalPairsEl.textContent = String(TOTAL_PAIRS);

    // Helper Functions
    function setMessage(text, visible = true) {
        messageEl.textContent = text;
        if (visible) messageEl.classList.remove("is-hidden");
        else messageEl.classList.add("is-hidden");
    }

    function resetStatsUI() {
        moves = 0;
        matches = 0;
        seconds = 0;

        movesEl.textContent = "0";
        matchesEl.textContent = "0";
        timeEl.textContent = "0";
        setMessage("", false);
    }

    function stopTimer() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function startTimer() {
        stopTimer();
        timerId = setInterval(() => {
            seconds += 1;
            timeEl.textContent = String(seconds);
        }, 1000);
    }

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function buildFacesShuffled() {
        const faces = [...facesBase, ...facesBase];
        return shuffle(faces);
    }

    function clearBoard() {
        boardEl.innerHTML = "";
    }

    function createCard(face) {
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "Memory card");
        card.dataset.face = face;

        const faceEl = document.createElement("div");
        faceEl.className = "card-face";
        faceEl.textContent = face;

        card.appendChild(faceEl);

        card.addEventListener("click", () => handleCardClick(card));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") handleCardClick(card);
        });

        return card;
    }

    function buildBoardFromFaces(faces) {
        clearBoard();
        faces.forEach((face) => {
            boardEl.appendChild(createCard(face));
        });
    }

    function flipAllDown() {
        const cards = boardEl.querySelectorAll(".card");
        cards.forEach((c) => {
            c.classList.remove("flipped", "wrong", "matched");
        });
    }

    function resetSelection() {
        firstCard = null;
        secondCard = null;
        lockBoard = false;
    }

    function endGame() {
        stopTimer();
        setMessage(`You won! ${moves} moves, ${seconds} seconds.`, true);
    }

    function handleCardClick(card) {
        if (lockBoard) return;
        if (card.classList.contains("matched")) return;
        // prevent double-click same card
        if (card === firstCard) return;
        if (card.classList.contains("flipped")) return;

        // Flip it
        card.classList.add("flipped");

        if (!firstCard) {
            firstCard = card;
            return;
        }

        // Second card
        secondCard = card;
        lockBoard = true;

        // Moves increase
        moves += 1;
        movesEl.textContent = String(moves);

        const face1 = firstCard.dataset.face;
        const face2 = secondCard.dataset.face;

        if (face1 === face2) {
            // Match
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            matches += 1;
            matchesEl.textContent = String(matches);

            resetSelection();

            if (matches === TOTAL_PAIRS) endGame();
            return;
        }

        // Wrong pair
        firstCard.classList.add("wrong");
        secondCard.classList.add("wrong");

        setTimeout(() => {
            firstCard.classList.remove("wrong", "flipped");
            secondCard.classList.remove("wrong", "flipped");
            resetSelection();
        }, 800);
    }

    // Buttons
    function newGame() {
        resetSelection();
        resetStatsUI();
        currentFaces = buildFacesShuffled();
        buildBoardFromFaces(currentFaces);
        startTimer();
    }

    function resetSameBoard() {
        resetSelection();
        resetStatsUI();
        flipAllDown();
        startTimer();
    }

    btnNewGame.addEventListener("click", newGame);
    btnReset.addEventListener("click", resetSameBoard);

    // Start automatically on load 
    newGame();
});
