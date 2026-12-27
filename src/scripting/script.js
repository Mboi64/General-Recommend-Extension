const URL = "https://api.tenrai.org/v1/";

const animeBtn = document.getElementById("generate-random-anime");
const mangaBtn = document.getElementById("generate-random-manga");
const container = document.getElementById("media-container");

animeBtn.addEventListener("click", () => {
  container.innerHTML = `<h2>Fuck Gen Ai</h2>`;
});

mangaBtn.addEventListener("click", () => {
  container.innerHTML = `<h2>Love Human Creativity</h2>`;
});
