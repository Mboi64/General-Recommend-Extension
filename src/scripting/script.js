import { getRandomAniManga } from "./apiCalls.js";

const animeBtn = document.getElementById("generate-random-anime");
const mangaBtn = document.getElementById("generate-random-manga");
const container = document.getElementById("media-container");

let layout = `
  <h2 id="media-title">{title}</h2>
  <img id="img-display" src="{link}" alt="{title}" />
  <p id="syno-display">{synopsis}</p> 
  <p id="rating">{rating}</p> 
  <p id="genre">{genre}</p>
`;

const filtered = (tags) => {
  if (tags.toLowerCase().includes("hentai")) {
    container.children[1].id = "filtered-img";
    container.children[2].id = "filtered-syno";
  }
};

animeBtn.addEventListener("click", async () => {
  try {
    const { images, titles, rating, synopsis, genres } =
      await getRandomAniManga("anime");
    const tags = genres.map((genre) => genre.name).join(" | ");

    // If hentai is included, have a css filtering out the image and synopsis
    // and include an overlay text stating "Inapproprate content"
    const synoElement = `Synopsis: ${synopsis ?? '<span id="not-provided">Not Provided</span>'}`;
    container.innerHTML = layout
      .replaceAll(/{title}/gi, titles[0].title)
      .replaceAll(/{link}/gi, images.jpg.image_url)
      .replaceAll(/{rating}/gi, rating)
      .replaceAll(/{synopsis}/gi, synoElement)
      .replaceAll(/{genre}/gi, tags);
    filtered(tags);
  } catch (err) {
    console.error(err);
    container.innerHTML = `<h2 id="error-msg">Something went wrong. Try Again</h2>`;
  }
});

mangaBtn.addEventListener("click", async () => {
  try {
    const { images, titles, score, synopsis, genres } =
      await getRandomAniManga("manga");
    const tags = genres.map((genre) => genre.name).join(" | ");
    const scoreElement = `Score: ${score ?? '<span id="not-provided">N/A</span>'}`;
    const synoElement = `Synopsis: ${synopsis ?? '<span id="not-provided">Not Provided</span>'}`;
    container.innerHTML = layout
      .replaceAll(/{title}/gi, titles[0].title)
      .replaceAll(/{link}/gi, images.jpg.image_url)
      .replaceAll(/{rating}/gi, scoreElement)
      .replaceAll(/{synopsis}/gi, synoElement)
      .replaceAll(/{genre}/gi, tags);
    filtered(tags);
  } catch (err) {
    console.error(err);
    container.innerHTML = `<h2 id="error-msg">Something went wrong. Try Again</h2>`;
  }
});
