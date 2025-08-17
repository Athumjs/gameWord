const point = document.getElementById("point");
const maxPoint = document.getElementById("max-point");
const word = document.getElementById("word");
const life = document.getElementById("life");
const bar = document.getElementById("bar");
fetch("https://api.dicionario-aberto.net/random")
  .then((data) => data.json())
  .then((data) => {
    word.innerText = data.word;
  });
bar.style.width = "0%";
maxPoint.innerText = window.localStorage.getItem("maxPoint") || 0;
document.addEventListener("keydown", async (ev) => {
  if (!/^[\p{L}\p{N}-]+$/u.test(ev.key)) return;
  const letters = word.innerText.split("");
  if (ev.key !== letters[0]) return;
  delete letters[0];
  word.innerText = letters.filter((letter) => letter).join("");
  point.innerText = parseInt(point.innerText) + 1;
  if (parseInt(point.innerText) >= parseInt(maxPoint.innerText)) {
    maxPoint.innerText = point.innerText;
    window.localStorage.setItem("maxPoint", maxPoint.innerText);
  }
  if (letters.length <= 1)
    return fetch("https://api.dicionario-aberto.net/random")
      .then((data) => data.json())
      .then((data) => {
        word.innerText = data.word;
      });
});

setInterval(() => {
  if (parseInt(life.innerText) <= 1)
    return window.open("../index.html", "_self");
  life.innerText = parseInt(life.innerText) - 1;
}, 1000);
