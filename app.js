// Constants
const USDA_API_BASE = 'https://api.nal.usda.gov/fdc/v1';
const STORAGE_KEYS = {
    API_KEY: 'usda_api_key',
    FOOD_LOG: 'nutrition_log_'
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    checkApiKey();
    displayCurrentDate();
    loadTodayLog();
});

// API Key Management
function checkApiKey() {
    const apiKey = localStorage.getItem(STORAGE_KEYS.API_KEY);
    if (apiKey) {
        document.getElementById('apiSetup').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
    } else {
        document.getElementById('apiSetup').style.display = 'block';
        document.getElementById('mainContent').style.display = 'none';
    }
}

function saveApiKey() {
    const apiKey = document.getElementById('apiKeyInput').value.trim();
    if (apiKey) {
        localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
        checkApiKey();
    } else {
        alert('Please enter a valid API key');
    }
}

function clearApiKey() {
    if (confirm('Are you sure you want to clear your API key?')) {
        localStorage.removeItem(STORAGE_KEYS.API_KEY);
        checkApiKey();
    }
}

// Date Management
function displayCurrentDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = today.toLocaleDateString('en-US', options);
}

function getTodayKey() {
    const today = new Date();
    return STORAGE_KEYS.FOOD_LOG + today.toISOString().split('T')[0];
}

// Food Search (USDA API)
async function searchFood() {
    const query = document.getElementById('foodSearch').value.trim();
    if (!query) {
        alert('Please enter a food to search');
        return;
    }

    const apiKey = localStorage.getItem(STORAGE_KEYS.API_KEY);
    const resultsDiv = document.getElementById('searchResults');

    resultsDiv.innerHTML = '<div class="loading">Searching...</div>';

    try {
        const response = await fetch(
            `${USDA_API_BASE}/foods/search?query=${encodeURIComponent(query)}&pageSize=10&api_key=${apiKey}`
        );

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();
        displaySearchResults(data.foods || []);
    } catch (error) {
        resultsDiv.innerHTML = '<div class="empty-state">Error searching for food. Please check your API key.</div>';
        console.error('Search error:', error);
    }
}

function displaySearchResults(foods) {
    const resultsDiv = document.getElementById('searchResults');

    if (foods.length === 0) {
        resultsDiv.innerHTML = '<div class="empty-state">No results found. Try a different search or add custom food.</div>';
        return;
    }

    resultsDiv.innerHTML = foods.map(food => {
        const nutrients = extractNutrients(food);
        return `
            <div class="search-result-item">
                <div class="result-info">
                    <h4>${food.description}</h4>
                    <p>
                        ${nutrients.calories} cal |
                        P: ${nutrients.protein}g |
                        C: ${nutrients.carbs}g |
                        F: ${nutrients.fat}g
                    </p>
                </div>
                <button onclick='addFoodToLog(${JSON.stringify(food)})'>Add</button>
            </div>
        `;
    }).join('');
}

function extractNutrients(food) {
    const nutrients = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0
    };

    if (food.foodNutrients) {
        food.foodNutrients.forEach(nutrient => {
            const nutrientId = nutrient.nutrientId;
            const value = Math.round(nutrient.value * 10) / 10 || 0;

            // Nutrient IDs from USDA database
            if (nutrientId === 1008) nutrients.calories = value; // Energy
            if (nutrientId === 1003) nutrients.protein = value;  // Protein
            if (nutrientId === 1005) nutrients.carbs = value;    // Carbs
            if (nutrientId === 1004) nutrients.fat = value;      // Fat
        });
    }

    return nutrients;
}

// Manual Food Entry
function toggleManualEntry() {
    const form = document.getElementById('manualForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function addCustomFood() {
    const name = document.getElementById('customName').value.trim();
    const calories = parseFloat(document.getElementById('customCalories').value) || 0;
    const protein = parseFloat(document.getElementById('customProtein').value) || 0;
    const carbs = parseFloat(document.getElementById('customCarbs').value) || 0;
    const fat = parseFloat(document.getElementById('customFat').value) || 0;
    const serving = parseFloat(document.getElementById('customServing').value) || 100;

    if (!name) {
        alert('Please enter a food name');
        return;
    }

    const customFood = {
        description: name + ` (${serving}g)`,
        foodNutrients: [
            { nutrientId: 1008, value: calories },
            { nutrientId: 1003, value: protein },
            { nutrientId: 1005, value: carbs },
            { nutrientId: 1004, value: fat }
        ]
    };

    addFoodToLog(customFood);

    // Clear form
    document.getElementById('customName').value = '';
    document.getElementById('customCalories').value = '';
    document.getElementById('customProtein').value = '';
    document.getElementById('customCarbs').value = '';
    document.getElementById('customFat').value = '';
    toggleManualEntry();
}

// Food Log Management
function addFoodToLog(food) {
    const todayKey = getTodayKey();
    const log = JSON.parse(localStorage.getItem(todayKey) || '[]');

    const logEntry = {
        id: Date.now(),
        name: food.description,
        nutrients: extractNutrients(food),
        timestamp: new Date().toISOString()
    };

    log.push(logEntry);
    localStorage.setItem(todayKey, JSON.stringify(log));

    loadTodayLog();
    document.getElementById('foodSearch').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function loadTodayLog() {
    const todayKey = getTodayKey();
    const log = JSON.parse(localStorage.getItem(todayKey) || '[]');

    displayFoodLog(log);
    calculateTotals(log);
}

function displayFoodLog(log) {
    const logDiv = document.getElementById('foodLog');

    if (log.length === 0) {
        logDiv.innerHTML = '<div class="empty-state">No food logged yet today. Search and add foods to start tracking!</div>';
        return;
    }

    logDiv.innerHTML = log.map(entry => `
        <div class="log-item">
            <div class="log-item-info">
                <h4>${entry.name}</h4>
                <div class="log-item-nutrients">
                    <span>${entry.nutrients.calories} cal</span>
                    <span>P: ${entry.nutrients.protein}g</span>
                    <span>C: ${entry.nutrients.carbs}g</span>
                    <span>F: ${entry.nutrients.fat}g</span>
                </div>
            </div>
            <button class="log-item-delete" onclick="removeFromLog(${entry.id})">Remove</button>
        </div>
    `).join('');
}

function removeFromLog(id) {
    const todayKey = getTodayKey();
    const log = JSON.parse(localStorage.getItem(todayKey) || '[]');
    const updatedLog = log.filter(entry => entry.id !== id);
    localStorage.setItem(todayKey, JSON.stringify(updatedLog));
    loadTodayLog();
}

function clearTodayLog() {
    if (confirm('Are you sure you want to clear today\'s log?')) {
        const todayKey = getTodayKey();
        localStorage.removeItem(todayKey);
        loadTodayLog();
    }
}

// Calculations
function calculateTotals(log) {
    const totals = log.reduce((acc, entry) => {
        acc.calories += entry.nutrients.calories;
        acc.protein += entry.nutrients.protein;
        acc.carbs += entry.nutrients.carbs;
        acc.fat += entry.nutrients.fat;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });

    document.getElementById('totalCalories').textContent = Math.round(totals.calories);
    document.getElementById('totalProtein').textContent = Math.round(totals.protein) + 'g';
    document.getElementById('totalCarbs').textContent = Math.round(totals.carbs) + 'g';
    document.getElementById('totalFat').textContent = Math.round(totals.fat) + 'g';
}

// Allow searching with Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('foodSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchFood();
            }
        });
    }
});
