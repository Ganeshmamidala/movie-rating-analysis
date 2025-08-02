const ctx = document.getElementById('movieChart').getContext('2d');

async function fetchMovies() {
    const apiKey = '50dd20a7'; // Your OMDb API key
    const movies = ['Inception', 'Titanic', 'Avatar', 'The Dark Knight', 'Interstellar'];
    const ratings = [];

    for (let movie of movies) {
        const response = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`);
        const data = await response.json();
        ratings.push(parseFloat(data.imdbRating));
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: movies,
            datasets: [{
                label: 'IMDB Rating',
                data: ratings,
                backgroundColor: 'rgba(54, 162, 235, 0.7)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10
                }
            }
        }
    });
}

fetchMovies();
