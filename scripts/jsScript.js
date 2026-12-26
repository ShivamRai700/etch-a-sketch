const container = document.querySelector("#container");
const resize = document.querySelector("#resize");

function createGrid(squaresPerSide) {
  const totalSquares = squaresPerSide * squaresPerSide;

  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.flex = `1 0 ${100 / squaresPerSide}%`;

    container.addEventListener("mouseover", (e) => {
      if (e.target.classList.contains("square")) {
        e.target.classList.add("drawn");
      }
    });

    container.appendChild(square);
  }
}

createGrid(16);

resize.addEventListener("click", () => {
  const rawInput = prompt("Enter the grid size (1-100) :");
  if (rawInput == null) {
    alert("Empty values are invalid!");
    return;
  }

  const input = Number(rawInput);

  if (!Number.isInteger(input) || input < 1 || input > 100) {
    alert("Enter a valid input between 1 and 100!");
    return;
  }

  // container.innerHTML = "";
  container.replaceChildren();
  createGrid(input);
});
