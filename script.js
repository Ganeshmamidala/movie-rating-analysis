const apiKey = '50dd20a7'; // Your OMDb API key

async function searchMovie() {
    const movieName = document.getElementById('movieInput').value.trim();
    if (!movieName) {
        alert("Please enter a movie name");
        return;
    }

    const response = await fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`);
    const data = await response.json();

    if (data.Response === "False") {
        alert("Movie not found!");
        return;
    }

    // Show movie details
    document.getElementById('movieDetails').classList.remove('hidden');
    document.getElementById('moviePoster').src = data.Poster;
    document.getElementById('movieTitle').textContent = data.Title;
    document.getElementById('movieYear').textContent = `Year: ${data.Year}`;
    document.getElementById('movieGenre').textContent = data.Genre;
    document.getElementById('movieRuntime').textContent = data.Runtime;
    document.getElementById('movieRating').textContent = data.imdbRating;
    document.getElementById('movieBoxOffice').textContent = data.BoxOffice || "N/A";

    // Show chart if BoxOffice data exists
    if (data.BoxOffice && data.BoxOffice !== "N/A") {
        const boxOfficeValue = parseInt(data.BoxOffice.replace(/[\$,]/g, ""));
        showChart(data.imdbRating, boxOfficeValue);
    } else {
        document.getElementById('chartContainer').classList.add('hidden');
    }
}

function showChart(rating, revenue) {
    document.getElementById('chartContainer').classList.remove('hidden');

    const ctx = document.getElementById('analysisChart').getContext('2d');
    if (window.myChart) {
        window.myChart.destroy();
    }

    window.myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['IMDB Rating', 'Box Office (Millions)'],
            datasets: [{
                label: 'Analysis',
                data: [rating, revenue / 1000000], // revenue converted to millions
                backgroundColor: ['#3b82f6', '#10b981']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}
