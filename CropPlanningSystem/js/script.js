// Global variables
let isLoggedIn = false;
let currentUser = null;

// Utility functions
function showMessage(elementId, message, type = 'success') {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.className = `result ${type}`;
        element.style.display = 'block';
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}

function redirectToDashboard() {
    window.location.href = 'dashboard.html';
}

function logout() {
    isLoggedIn = false;
    currentUser = null;
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// Form validation
function validateForm(formData) {
    for (let [key, value] of formData.entries()) {
        if (!value.trim()) {
            return `${key.charAt(0).toUpperCase() + key.slice(1)} is required.`;
        }
    }
    return null;
}

// Login form handler
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const error = validateForm(formData);
        if (error) {
            showMessage('loginMessage', error, 'error');
            return;
        }

        // Simulate login (in real app, this would be an API call)
        const email = formData.get('email');
        const password = formData.get('password');

        // Dummy check
        if (email && password) {
            isLoggedIn = true;
            currentUser = { email: email, name: 'Farmer' };
            localStorage.setItem('user', JSON.stringify(currentUser));
            showMessage('loginMessage', 'Login successful! Redirecting...');
            setTimeout(redirectToDashboard, 1000);
        } else {
            showMessage('loginMessage', 'Invalid credentials.', 'error');
        }
    });
}

// Register form handler
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const error = validateForm(formData);
        if (error) {
            showMessage('registerMessage', error, 'error');
            return;
        }

        // Simulate registration
        const user = {
            name: formData.get('name'),
            email: formData.get('email'),
            location: formData.get('location')
        };

        // Store in localStorage (in real app, send to server)
        localStorage.setItem('user', JSON.stringify(user));
        showMessage('registerMessage', 'Registration successful! Please login.');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

// Logout handler
if (document.getElementById('logoutBtn')) {
    document.getElementById('logoutBtn').addEventListener('click', logout);
}

// Crop recommendation logic
function getCropRecommendation(soilType, soilPh, nitrogen, phosphorus, potassium, rainfall, temperature, waterAvailability) {
    let crop = 'Wheat';
    let yield = 2000; // kg/ha
    let risk = 'Low';
    let profit = 50000; // INR

    // Simple AI simulation logic
    if (soilType === 'loamy' && rainfall > 1000) {
        crop = 'Rice';
        yield = 3000;
        profit = 75000;
    } else if (soilType === 'sandy' && waterAvailability === 'low') {
        crop = 'Millet';
        yield = 1500;
        risk = 'Medium';
        profit = 30000;
    } else if (temperature > 30) {
        crop = 'Cotton';
        yield = 1800;
        profit = 60000;
    } else if (soilPh < 6) {
        crop = 'Barley';
        yield = 2200;
        profit = 55000;
    }

    // Adjust based on nutrients
    if (nitrogen > 100 && phosphorus > 50 && potassium > 50) {
        yield += 500;
        profit += 10000;
    }

    return { crop, yield, risk, profit };
}

// Recommendation form handler
if (document.getElementById('recommendationForm')) {
    document.getElementById('recommendationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);

        const soilType = formData.get('soilType');
        const soilPh = parseFloat(formData.get('soilPh'));
        const nitrogen = parseFloat(formData.get('nitrogen'));
        const phosphorus = parseFloat(formData.get('phosphorus'));
        const potassium = parseFloat(formData.get('potassium'));
        const rainfall = parseFloat(formData.get('rainfall'));
        const temperature = parseFloat(formData.get('temperature'));
        const waterAvailability = formData.get('waterAvailability');

        const recommendation = getCropRecommendation(soilType, soilPh, nitrogen, phosphorus, potassium, rainfall, temperature, waterAvailability);

        const resultDiv = document.getElementById('recommendationResult');
        resultDiv.innerHTML = `
            <h3>Recommended Crop: ${recommendation.crop}</h3>
            <p>Expected Yield: ${recommendation.yield} kg/ha</p>
            <p>Risk Level: ${recommendation.risk}</p>
            <p>Estimated Profit: ₹${recommendation.profit}</p>
        `;
        resultDiv.className = 'result success';
        resultDiv.style.display = 'block';
    });
}

// Weather data simulation
function generateWeatherData() {
    const temperature = Math.floor(Math.random() * 20) + 15; // 15-35°C
    const rainfall = Math.floor(Math.random() * 100) + 20; // 20-120 mm
    const humidity = Math.floor(Math.random() * 40) + 40; // 40-80%

    let alertClass = 'good';
    let alertMessage = 'Good';

    if (rainfall < 50) {
        alertClass = 'moderate';
        alertMessage = 'Moderate - Consider irrigation';
    } else if (rainfall > 100) {
        alertClass = 'risky';
        alertMessage = 'Risky - Potential flooding';
    }

    return { temperature, rainfall, humidity, alertClass, alertMessage };
}

// Weather page handler
if (document.getElementById('refreshWeather')) {
    function updateWeather() {
        const weather = generateWeatherData();
        document.getElementById('temperature').textContent = `${weather.temperature}°C`;
        document.getElementById('rainfall').textContent = `${weather.rainfall} mm`;
        document.getElementById('humidity').textContent = `${weather.humidity}%`;

        const alertDiv = document.getElementById('weatherAlert');
        alertDiv.textContent = `Weather condition: ${weather.alertMessage}`;
        alertDiv.className = `alert ${weather.alertClass}`;
    }

    document.getElementById('refreshWeather').addEventListener('click', updateWeather);
    updateWeather(); // Initial load
}

// Market data
const marketData = [
    { crop: 'Rice', price: 25, demand: 'High' },
    { crop: 'Wheat', price: 20, demand: 'Medium' },
    { crop: 'Cotton', price: 50, demand: 'High' },
    { crop: 'Millet', price: 30, demand: 'Low' },
    { crop: 'Barley', price: 18, demand: 'Medium' },
    { crop: 'Maize', price: 15, demand: 'High' }
];

// Market table population
if (document.getElementById('marketTable')) {
    const tbody = document.querySelector('#marketTable tbody');
    marketData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.crop}</td>
            <td>${item.price}</td>
            <td class="${item.demand.toLowerCase().replace(' ', '-')}-demand">${item.demand}</td>
        `;
        tbody.appendChild(row);
    });
}

// Contact form handler
if (document.getElementById('contactForm')) {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const error = validateForm(formData);
        if (error) {
            showMessage('contactMessage', error, 'error');
            return;
        }

        // Simulate sending message
        showMessage('contactMessage', 'Message sent successfully! We will get back to you soon.');
        this.reset();
    });
}

// Check login status on page load
document.addEventListener('DOMContentLoaded', function() {
    const user = localStorage.getItem('user');
    if (user) {
        currentUser = JSON.parse(user);
        isLoggedIn = true;
    }

    // Redirect to login if not logged in and trying to access dashboard pages
    const protectedPages = ['dashboard.html', 'recommendation.html', 'weather.html', 'market.html'];
    if (protectedPages.includes(window.location.pathname.split('/').pop()) && !isLoggedIn) {
        window.location.href = 'login.html';
    }
});
