const searchForm = document.getElementById('search-form');

searchForm.addEventListener('submit', async function (evt) {
    evt.preventDefault();

    const queryValue = document.querySelector('#query').value;

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${queryValue}`);

        const searchResults = await response.json();
        console.log(searchResults);

    } catch (error) {
        console.log(error.message);
    }
});