const searchForm = document.getElementById('search-form');
const container = document.getElementById('results');


searchForm.addEventListener('submit', async function (evt) {
    evt.preventDefault();

    const queryValue = document.querySelector('#query').value;

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${queryValue}`);
        const searchResults = await response.json();

        container.innerHTML="";
        searchResults.forEach(tvShow => {
            const article=document.createElement("article");

            const h2= document.createElement("h2");
            h2.textContent=tvShow.show.name;

            const a= document.createElement("a");
            a.href=tvShow.show.url;
            a.target="_blank";

            const img=document.createElement("img");
            img.src = tvShow.show.image?tvShow.show.image.medium:'https://placehold.co/210x295?text=Not%20Found';
            img.alt=tvShow.show.name;

            const div= document.createElement("div");
            div.innerText = tvShow.show.summary;

            article.appendChild(h2);
            article.appendChild(a);
            article.appendChild(img);
            article.appendChild(div);

            container.appendChild(article);
   
        });

    } catch (error) {
        console.log(error.message);
    }
});