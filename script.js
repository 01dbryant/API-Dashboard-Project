// dog image API
const getDogImage = async () => {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();
        document.getElementById('dog-output').innerHTML = `<img src="${data.message}" alt="Random Dog" />`;
    } catch (error) {
        console.error('Error fetching dog image:', error);
    }
};

document.getElementById('dog-api').querySelector('button').addEventListener('click', getDogImage);


// cat image API
const getCatImage = async () => {
    try {
        const response = await fetch('https://api.thecatapi.com/v1/images/search'); 
        const data = await response.json();
        document.getElementById('cat-output').innerHTML = `<img src="${data[0].url}" alt="Random Cat" />`;
    } catch (error) {
        console.error('Error fetching cat image:', error);
    }
};

document.getElementById('cat-api').querySelector('button').addEventListener('click', getCatImage);

// Github API
const getGitHubUser = async () => {
    try {
        const username = document.getElementById('github-username').value;
        const response = await fetch(`https://api.github.com/users/${username}`);
        const data = await response.json();
        if (response.ok) {
        document.getElementById('github-output').innerHTML = `
            <p><strong>Name:</strong> ${data.name || 'N/A'}</p>
            <p><strong>Public Repos:</strong> ${data.public_repos}</p>
            <p><strong>Followers:</strong> ${data.followers}</p>
            <img src="${data.avatar_url}" alt="Avatar" width="100" />
        `;
    } else {
        document.getElementById('github-output').innerHTML = `<p>User not found</p>`;
    }
} catch (error) {
    console.error('Error fetching GitHub user:', error);
    document.getElementById('github-output').innerHTML = `<p>Error: ${error.message}</p>`;
    document.getElementById('github-username').value = '';
}
};

document.getElementById('github-api').querySelector('button').addEventListener('click', getGitHubUser);

//Joke API
const getjoke=async()=>{
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        document.getElementById('joke-output').innerHTML = `<p>${data.setup} - ${data.punchline}</p>`;
    } catch (error) {
        console.error('Error fetching joke:', error);
    }
};

document.getElementById('joke-api').querySelector('button').addEventListener('click', getjoke);

const convertCurrency = async () => {
    try {
        const usdAmount = document.getElementById('usd-amount').value || 1;
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        const nairaRate = data.rates.NGN;
        const nairaAmount = (usdAmount * nairaRate).toFixed(2);
        
        document.getElementById('currency-output').innerHTML = `
            <div style="text-align: center;">
                <h3>USD to Naira Conversion</h3>
                <p><strong>$${usdAmount} USD</strong> = <strong>₦${nairaAmount} NGN</strong></p>
                <p>Exchange Rate: 1 USD = ₦${nairaRate.toFixed(2)} NGN</p>
            </div>
        `;
    } catch (error) {
        console.error('Error fetching currency rates:', error);
        document.getElementById('currency-output').innerHTML = '<p>Error fetching exchange rates. Please try again.</p>';
    }
};

document.getElementById('currency-api').querySelector('button').addEventListener('click', convertCurrency);

// Weather API
const getWeather = async () => {
    try {
        const city = document.getElementById('city-input').value || 'London';
        const response = await fetch(`https://wttr.in/${city}?format=j1`);
        const data = await response.json();
        if (response.ok && data.current_condition) {
            const current = data.current_condition[0];
            const location = data.nearest_area[0];
            document.getElementById('weather-output').innerHTML = `
                <h3>Weather in ${location.areaName[0].value}</h3>
                <p><strong>Temperature:</strong> ${current.temp_C}°C</p>
                <p><strong>Condition:</strong> ${current.weatherDesc[0].value}</p>
                <p><strong>Humidity:</strong> ${current.humidity}%</p>
                <p><strong>Wind:</strong> ${current.windspeedKmph} km/h</p>
            `;
        } else {
            document.getElementById('weather-output').innerHTML = `<p>City not found. Please try again.</p>`;
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
        document.getElementById('weather-output').innerHTML = '<p>Error fetching weather data. Please try again.</p>';
    }
};

document.getElementById('weather-api').querySelector('button').addEventListener('click', getWeather);

//Trending Movies API
const getTrendingMovies = async () => {
    try {
        const response = await fetch('https://api.sampleapis.com/movies/animation');
        const data = await response.json();
        const movies = data.slice(0, 5);
        document.getElementById('movies-output').innerHTML = movies.map(movie => `
            <div style="margin-bottom: 15px; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                <h4>${movie.title}</h4>
                <p><strong>Year:</strong> ${movie.year || 'N/A'}</p>
                <p><strong>Genre:</strong> ${movie.genre ? movie.genre.join(', ') : 'Animation'}</p>
                ${movie.posterURL ? `<img src="${movie.posterURL}" alt="${movie.title}" style="width: 100px; height: auto;" />` : ''}
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching movies:', error);
        document.getElementById('movies-output').innerHTML = '<p>Error fetching movies. Please try again.</p>';
    }
};

document.getElementById('movies-api').querySelector('button').addEventListener('click', getTrendingMovies);

//Random Ice Cream API
const getrandomIcecream = async () => {
    try {
        // Local ice cream flavors - no API call needed
        const iceCreamFlavors = [
            { flavor: "Vanilla", type: "Classic" },
            { flavor: "Chocolate", type: "Classic" },
            { flavor: "Strawberry", type: "Fruit" },
            { flavor: "Mint Chocolate Chip", type: "Specialty" },
            { flavor: "Rocky Road", type: "Specialty" },
            { flavor: "Cookies & Cream", type: "Specialty" },
            { flavor: "Pistachio", type: "Nut" },
            { flavor: "Butter Pecan", type: "Nut" },
            { flavor: "Neapolitan", type: "Mixed" },
            { flavor: "Rainbow Sherbet", type: "Sherbet" }
        ];
        
        const randomIndex = Math.floor(Math.random() * iceCreamFlavors.length);
        const icecream = iceCreamFlavors[randomIndex];

        document.getElementById('icecream-output').innerHTML = `
            <div style="margin-bottom: 15px; padding: 10px; border: 1px solid #ddd; border-radius: 5px; text-align: center;">
                <h4>🍦 ${icecream.flavor}</h4>
                <p><strong>Type:</strong> ${icecream.type}</p>
                <p style="font-style: italic; color: #666;">Enjoy your random ice cream flavor!</p>
            </div>
        `;
    } catch (error) {
        console.error('Error displaying ice cream flavors:', error);
        document.getElementById('icecream-output').innerHTML = '<p>Error displaying ice cream flavors. Please try again.</p>';
    }
};


