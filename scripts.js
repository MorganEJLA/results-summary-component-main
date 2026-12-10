async function loadScores() {
  const response = await fetch("data.json");
  const data = await response.json();
  const list = document.querySelector(".summary ul");

  let totalScore = 0;
  data.forEach((item) => {
    const row = document.createElement("li");
    row.className = item.category.toLowerCase();

    const icon = document.createElement("img");
    icon.src = item.icon;
    icon.alt = "";

    const label = document.createElement("span");
    label.className = "label";
    label.textContent = item.category;

    const scoreValue = document.createElement("span");
    scoreValue.className = "score-value";

    const number = document.createElement("strong");
    number.textContent = item.score;
    scoreValue.append(number, " / 100");

    row.append(icon, label, scoreValue);

    totalScore += item.score;
    list.appendChild(row);
  });

  const averageScore = Math.round(totalScore / data.length);
  document.querySelector(".score__number").textContent = averageScore;
}
loadScores();
