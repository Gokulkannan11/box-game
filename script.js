let boxes = [0, 0, 0, 0]; // [A, B, C, D]

function setInitial() {
  let initial = document.getElementById("initial").value;
  if (!initial || isNaN(initial)) {
    alert("Enter a valid number");
    return;
  }
  let n = parseInt(initial);
  boxes = [n, n * 2, n * 4, n * 8];
  updateDisplay();
}

function applyChoice(choice) {
  if (boxes.every(val => val === 0)) {
    alert("Please set initial value first!");
    return;
  }

  if (choice === 1) {
    // Each box filled twice
    boxes = boxes.map(val => val * 2);
  } else if (choice === 2) {
    // Consecutive boxes empty, pushed to last
    // [A,B,C,D] => [0,0,C,D+A+B]
    boxes = [0, 0, boxes[2], boxes[3] + boxes[0] + boxes[1]];
  } else if (choice === 3) {
    // Odd → Even (A → B, C → D)
    boxes[1] += boxes[0];
    boxes[0] = 0;
    boxes[3] += boxes[2];
    boxes[2] = 0;
  }

  updateDisplay();
}

function updateDisplay() {
  document.getElementById("boxA").innerText = "A (Violet): " + boxes[0];
  document.getElementById("boxB").innerText = "B (Orange): " + boxes[1];
  document.getElementById("boxC").innerText = "C (Green): " + boxes[2];
  document.getElementById("boxD").innerText = "D (White): " + boxes[3];
}
