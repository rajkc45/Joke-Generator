let setupEl = document.querySelector("#setup");
let punchlineEl = document.querySelector("#punchline");

// STORE CURRENT JOKE (IMPORTANT FIX)
let currentJoke = null;


// REVEAL BUTTON (NO FETCH HERE)
document.querySelector("#revealBtn").addEventListener("click", function () {

    console.log("Reveal clicked");

    if (!currentJoke) {
        console.log("No joke loaded yet");
        return;
    }

    punchlineEl.innerText = currentJoke.punchline;
});


// NEW JOKE BUTTON (FETCH ONCE HERE)
document.querySelector("#newJokeBtn").addEventListener("click", async function () {

    console.log("New joke clicked");

    currentJoke = await fetchdata();

    if (!currentJoke) return;

    setupEl.innerText = currentJoke.setup;
    punchlineEl.innerText = ""; // hide punchline
});


// FETCH FUNCTION (CORRECT)
async function fetchdata() {
    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.log("Error:", error);
    }
}