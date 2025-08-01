// sliders color changing
const redSlider = document.getElementById("rangeRed");
const greenSlider = document.getElementById("rangeGreen");
const blueSlider = document.getElementById("rangeBlue");

function updateBackgroundColor() {
  const r = redSlider.value;
  const g = greenSlider.value;
  const b = blueSlider.value;

  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

redSlider.addEventListener("input", updateBackgroundColor);
greenSlider.addEventListener("input", updateBackgroundColor);
blueSlider.addEventListener("input", updateBackgroundColor);

updateBackgroundColor();

//Button press and hold
const button = document.getElementById("red-button");
const display = document.getElementById("clicks");

let press = 0;
let holdInterval;
let holdTimeout;
let isHolding = false;

button.addEventListener("mousedown", function () {
  holdTimeout = setTimeout(() => {
    isHolding = true;
    holdInterval = setInterval(() => {
      press++;
      display.textContent = press;
    }, 150); // speed of hold count
  }, 300); // time to activate hold count
});

button.addEventListener("mouseup", function () {
  clearTimeout(holdTimeout);
  clearInterval(holdInterval);

  if (!isHolding) {
    press++;
    display.textContent = press;
  }

  isHolding = false;
});

button.addEventListener("mouseleave", function () {
  clearTimeout(holdTimeout);
  clearInterval(holdInterval);
  isHolding = false;
});
