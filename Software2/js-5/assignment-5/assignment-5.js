async function getChuckNorrisJoke() {
    try {
        const response = await fetch('https://api.chucknorris.io/jokes/random');

        const jokeData = await response.json();

        console.log(jokeData.value);

    } catch (error) {
        console.error(error.message);
    }
}
getChuckNorrisJoke();