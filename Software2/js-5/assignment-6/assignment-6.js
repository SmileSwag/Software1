
    const searchForm=document.getElementById("search-form");
    const container=document.getElementById("results")
    searchForm.addEventListener("submit",async function getChuckNorrisJoke(evt){
        evt.preventDefault();

        const queryValue= document.querySelector("#query").value;

        try {
            const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${queryValue}`);

            const data = await response.json();

            container.innerHTML="";
            data.result.forEach(joke => {
                const article=document.createElement("article")
                const p = document.createElement("p")
                p.textContent=joke.value;

                article.appendChild(p)
                container.appendChild(article);
            });


        } catch (error) {
            console.error(error.message);
        }
    })
