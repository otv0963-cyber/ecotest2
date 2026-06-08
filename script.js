const trash = document.querySelector("#trash");
const bins = document.querySelectorAll(".bin");
const scorePop = document.querySelector("#scorePop");

// คะแนนรวม
let score = 0;

// สร้างตัวแสดงคะแนน
const scoreText = document.createElement("div");
scoreText.style.position = "absolute";
scoreText.style.top = "80px";
scoreText.style.right = "20px";
scoreText.style.color = "white";
scoreText.style.fontSize = "24px";
scoreText.style.fontWeight = "bold";
scoreText.style.zIndex = "999";

scoreText.textContent = "Point: 0";
document.querySelector(".phone").appendChild(scoreText);

const trashItems = [
  { type: "recycle", x: 253, y: 390 },
  { type: "food", x: 80, y: 382 },
  { type: "general", x: 210, y: 430 },
  { type: "hazard", x: 300, y: 450 }
];

let current = trashItems[0];

function nextTrash() {
  current = trashItems[Math.floor(Math.random() * trashItems.length)];

  trash.style.left = current.x + "px";
  trash.style.top = current.y + "px";
}

function showPoints(text, good) {
  scorePop.textContent = text;
  scorePop.style.color = good ? "#00ff00" : "#ff3333";

  scorePop.classList.remove("show");
  void scorePop.offsetWidth;
  scorePop.classList.add("show");
}

bins.forEach((bin) => {
  bin.addEventListener("click", () => {

    const good = bin.dataset.type === current.type;

    if (good) {
      score += 20;
      showPoints("+20", true);
    } else {
      score -= 10;
      showPoints("-10", false);
    }

    scoreText.textContent = "Point: " + score;

    nextTrash();
  });
});

trash.addEventListener("click", nextTrash);

nextTrash();