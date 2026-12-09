// Enable the demo form when JavaScript is available.
const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");
const submitButton = form.querySelector("button");

submitButton.disabled = false;

// Show a confirmation after the browser validates the required fields.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  statusMessage.textContent =
    "Your request is ready. This demo does not send messages.";
});

//Random Game Fetch function
async function getRandomGame() {
  const apiKey = "0012342f8d1947e7a286a0dbf2482bb8";
  const url = `https://api.rawg.io/api/games?key=${apiKey}&platforms=12&page_size=40`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not fetch games");
  }

  const data = await response.json();
  const games = data.results;

  if (games.length === 0) {
    throw new Error("No games found");
  }

  const randomIndex = Math.floor(Math.random() * games.length);

  return games[randomIndex];
}

async function displayRandomGame() {
  const status = document.getElementById("game-status");
  const image = document.getElementById("game-image");

  status.textContent = "Loading game...";

  try {
    const game = await getRandomGame();

    document.getElementById("game-name").textContent = game.name;

    document.getElementById("game-release").textContent =
      game.released || "Unknown";

    document.getElementById("game-rating").textContent = game.rating + " / 5";

    if (game.background_image) {
      image.src = game.background_image;
      image.alt = "Artwork for " + game.name;
      image.hidden = false;
    } else {
      image.hidden = true;
    }

    status.hidden = true;
  } catch (error) {
    status.textContent = "Unable to load a game.";
    console.error(error);
  }
}

document
  .getElementById("random-game-button")
  .addEventListener("click", displayRandomGame);

// Display a random game when the page loads
displayRandomGame();

const slider = document.getElementById("comparison-slider");
const afterImage = document.getElementById("after-image");
const comparisonLine = document.getElementById("comparison-line");

slider.addEventListener("input", function () {
  const value = slider.value;

  afterImage.style.clipPath = "inset(0 " + (100 - value) + "% 0 0)";

  comparisonLine.style.left = value + "%";

  slider.setAttribute("aria-valuetext", value + "% of restored image visible");
});

//Scale Logo on hover
const logo = document.getElementById("logo");

logo.style.transition = "transform 0.3s ease";

logo.addEventListener("mouseenter", () => {
  logo.style.transform = "scale(1.1)";
});

logo.addEventListener("mouseleave", () => {
  logo.style.transform = "scale(1)";
});
