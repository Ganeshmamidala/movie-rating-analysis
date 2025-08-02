const apiKey = '50dd20a7'; // Your OMDb API key

async function searchMovie() {
    const movieName = document.getElementById('movieInput').value;
    if (!movieName) {
        alert("Please enter a movie name");
        return;
    }

    const response = await fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`);
    const data = await response.json();

    if (data.Response === "False") {
        document.getElementById('movieDetails').innerHTML = `<p>Movie not found</p>`;
        return;
    }

    // Show main movie details
    document.getElementById('movieDetails').innerHTML = `
        <h3>${data.Title} (${data.Year})</h3>
        <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
        <p><strong>Genre:</strong> ${data.Genre}</p>
        <img src="${data.Poster}" alt="${data.Title}" width="150">
    `;

    // Recommend similar movies based on first genre
    const genre = data.Genre.split(",")[0].trim();
    recommendMovies(genre);
}

async function recommendMovies(genre) {
    const response = await fetch(`https://www.omdbapi.com/?s=${genre}&apikey=${apiKey}`);
    const data = await response.json();

    if (data.Response === "False") {
        document.getElementById('recommendations').innerHTML = `<p>No recommendations found</p>`;
        return;
    }

    // Show top 5 recommended movies
    const movies = data.Search.slice(0, 5);
    let output = '';
    movies.forEach(movie => {
        output += `
            <div class="movie-card">
                <img src="${movie.Poster}" alt="${movie.Title}" width="100">
                <p>${movie.Title}</p>
            </div>
        `;
    });
    document.getElementById('recommendations').innerHTML = output;
}
