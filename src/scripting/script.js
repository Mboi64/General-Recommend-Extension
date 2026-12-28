import { getRandomAniManga } from "./apiCalls.js";

const animeBtn = document.getElementById("generate-random-anime");
const mangaBtn = document.getElementById("generate-random-manga");
const container = document.getElementById("media-container");

let layout = `<h2>{title}</h2>
<img src="{link}" alt="{title}" />
<p>{synopsis}</p> <p>{rating}</p> <p>{genre}</p>`;

// TODO: provide a filtering tool for users

animeBtn.addEventListener("click", async () => {
  try {
    const { images, titles, rating, synopsis, genres } =
      await getRandomAniManga("anime");
    let type = genres.map((genre) => genre.name).join(" | ");

    // If hentai is included, have a css filtering out the image and synopsis
    // and include an overlay text stating "Inapproprate content"

    container.innerHTML = layout
      .replaceAll(/{title}/gi, titles[0].title)
      .replaceAll(/{link}/gi, images.jpg.image_url)
      .replaceAll(/{rating}/gi, rating)
      .replaceAll(
        /{synopsis}/gi,
        `Synopsis: ${synopsis ?? '<span id="not-provided">Not Provided</span>'}`,
      )
      .replaceAll(/{genre}/gi, type);
  } catch (err) {
    console.error(err);
    container.innerHTML = `<h2 id="error-msg">Something went wrong. Try Again</h2>`;
  }
});

mangaBtn.addEventListener("click", async () => {
  try {
    const { images, titles, score, synopsis, genres } =
      await getRandomAniManga("manga");
    let type = genres.map((genre) => genre.name).join(" | ");

    container.innerHTML = layout
      .replaceAll(/{title}/gi, titles[0].title)
      .replaceAll(/{link}/gi, images.jpg.image_url)
      .replaceAll(
        /{rating}/gi,
        `Score: ${score ?? '<span id="not-provided">N/A</span>'}`,
      )
      .replaceAll(
        /{synopsis}/gi,
        `Synopsis: ${synopsis ?? '<span id="not-provided">Not Provided</span>'}`,
      )
      .replaceAll(/{genre}/gi, type);
  } catch (err) {
    console.error(err);
    container.innerHTML = `<h2 id="error-msg">Something went wrong. Try Again</h2>`;
  }
});
