// spinner.js
var rotation = 0;
var spinInterval = null;

export function startSpinner() {
  var spinner = document.getElementById("spinner");
  spinner.classList.remove("spinner--hidden");

  // Prevent multiple intervals
  if (spinInterval) clearInterval(spinInterval);

  spinInterval = setInterval(() => {
    rotation = (rotation + 6) % 360; // Rotate smoothly
    spinner.style.transform = `rotate(${rotation}deg)`;
  }, 16);
}

export function stopSpinner() {
  var spinner = document.getElementById("spinner");
  spinner.classList.add("spinner--hidden");

  clearInterval(spinInterval);
  spinInterval = null;
  spinner.style.transform = "rotate(0deg)";
}
