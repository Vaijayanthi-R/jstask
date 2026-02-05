
const inputText = document.getElementById('inputText');
const submitBtn = document.getElementById('submitBtn');
const stopBtn = document.getElementById('stopBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const outputText = document.getElementById('outputText');

let text = '';
let index = 0;
let interval = null;
let speed = 5;
let running = false;
speedSlider.oninput = () => {
    speed = parseInt(speedSlider.value);
    speedValue.textContent = speed;
 
    if (running && interval) {
        clearInterval(interval);
        startDisplay();
    }
};
function getDelay() {
    return 500 - ((speed - 1) * 23.68);
}

submitBtn.onclick = () => {
    if (running) {
        clearInterval(interval);
        running = false;
    }
    
    text = inputText.value.trim() || "Hello World!";
    index = 0;
    running = true;
    outputText.textContent = '';
    startDisplay();
};

stopBtn.onclick = () => {
    if (interval) {
        clearInterval(interval);
        interval = null;
    }
    running = false;
};
function startDisplay() {
    function displayChar() {
        if (index < text.length) {
            outputText.textContent += text.charAt(index);
            index++;
        } else {
         
            outputText.textContent = '';
            index = 0;
        }
    }

    if (interval) {
        clearInterval(interval);
    }
    
    interval = setInterval(displayChar, getDelay());
}

speedValue.textContent = speed;