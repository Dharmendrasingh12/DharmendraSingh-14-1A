
const jokeSetup = document.getElementById("joke-setup");
const jokePunchline = document.getElementById("joke-punchline");
const jokeButton = document.getElementById("joke-button");
const status = document.getElementById("status");

async function getJoke() {
    jokeButton.disabled = true;

    jokeSetup.textContent = "Loading a funny joke...";
    jokePunchline.textContent = "";
    status.textContent = "";

    try {
        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch joke");
        }

        const data = await response.json();

        jokeSetup.textContent = data.setup;
        jokePunchline.textContent = data.punchline;

    } catch (error) {
        jokeSetup.textContent =
            "Oops! Couldn't fetch a joke.";

        jokePunchline.textContent =
            "Please check your internet connection and try again.";

        status.textContent = "Error loading joke.";

    } finally {
        jokeButton.disabled = false;
    }
}

jokeButton.addEventListener("click", getJoke);

// Load a joke when the website opens
getJoke();
