const seachBar = document.querySelector("#search_bar");
const searchBtn = document.querySelector("#search_btn");
const movieSection = document.querySelector(".main");

let loading = false;
let apikey = "155d68f3";

const getMovies = async (searchTerm = "Batman") => {
    loading = true;
    let url = `https://www.omdbapi.com/?s=${searchTerm}&apikey=${apikey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "True") {
            displayMovies(data.Search);
        } else {
            movieSection.textContent = "No movies found";
        }
    } catch (error) {
        console.error("Movie response failed:", error);
    } finally {
        loading = false;
    }
};

const displayMovies = (movies) => {
    movieSection.innerHTML = ""; 

    movies.forEach((movie) => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <h2>${movie.Title}</h2>
            <div class="poster"> 
                <img src="${movie.Poster !== "N/A" ? movie.Poster : "no-image.png"}" alt="${movie.Title}">
            </div>
            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Type:</strong> ${movie.Type}</p>
        `;
        movieSection.appendChild(card);
    });
};

searchBtn.addEventListener("click", () => {
    const searchValue = seachBar.value.trim();
    if (searchValue) {
        getMovies(searchValue);
    }
});

getMovies();