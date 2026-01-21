let minute = 0;
let second = 0;
let millisecond = 0;

let timer = null;
let isRunning = false;

let lapCount = 0;
let lastLapTime = 0;

const minDisplay = document.getElementById("minute");
const secDisplay = document.getElementById("second");
const msDisplay = document.getElementById("millisecond");

const leftBtn = document.querySelector(".reset");
const rightBtn = document.querySelector(".play");
const lapList = document.querySelector(".lap-list");

leftBtn.textContent = "Lap";
leftBtn.disabled = true;

rightBtn.textContent = "Start";
rightBtn.classList.add("start");
rightBtn.classList.remove("stop");

function updateDisplay() {
    minDisplay.textContent = minute.toString().padStart(2, "0");
    secDisplay.textContent = second.toString().padStart(2, "0");
    msDisplay.textContent = millisecond.toString().padStart(2, "0");
}

function getTotalTimeInMs() {
    return minute * 60000 + second * 1000 + millisecond * 10;
}

function formatTime(ms) {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const cs = Math.floor((ms % 1000) / 10);

    return `${m.toString().padStart(2, "0")}:${s
        .toString()
        .padStart(2, "0")}.${cs.toString().padStart(2, "0")}`;
}

function startStopwatch() {
    if (isRunning) return;

    isRunning = true;
    clearInterval(timer);

    leftBtn.textContent = "Lap";
    leftBtn.disabled = false;

    rightBtn.textContent = "Stop";
    rightBtn.classList.remove("start");
    rightBtn.classList.add("stop");

    timer = setInterval(() => {
        millisecond++;

        if (millisecond === 100) {
            millisecond = 0;
            second++;
        }

        if (second === 60) {
            second = 0;
            minute++;
        }

        updateDisplay();
    }, 10);
}

function stopStopwatch() {
    if (!isRunning) return;

    clearInterval(timer);
    isRunning = false;

    leftBtn.textContent = "Reset";
    leftBtn.disabled = false;

    rightBtn.textContent = "Start";
    rightBtn.classList.remove("stop");
    rightBtn.classList.add("start");
}

function resetStopwatch() {
    clearInterval(timer);
    isRunning = false;

    minute = 0;
    second = 0;
    millisecond = 0;

    lapCount = 0;
    lastLapTime = 0;

    updateDisplay();

    leftBtn.textContent = "Lap";
    leftBtn.disabled = true;

    rightBtn.textContent = "Start";
    rightBtn.classList.remove("stop");
    rightBtn.classList.add("start");

    lapList.innerHTML = "";
}

function recordLap() {
    if (!isRunning) return;

    lapCount++;

    const totalTime = getTotalTimeInMs();
    const splitTime = totalTime - lastLapTime;
    lastLapTime = totalTime;

    const li = document.createElement("li");
    li.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span>${formatTime(splitTime)}</span>
        <span>${formatTime(totalTime)}</span>
    `;

    lapList.prepend(li);
}

rightBtn.addEventListener("click", () => {
    isRunning ? stopStopwatch() : startStopwatch();
});

leftBtn.addEventListener("click", () => {
    isRunning ? recordLap() : resetStopwatch();
});
