// API Configuration
const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// DOM Elements
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const recipeContainer = document.getElementById('recipe-container');
const recipeDetails = document.getElementById('recipe-details');
const recipeName = document.getElementById('recipe-name');
const recipeImage = document.getElementById('recipe-image');
const recipeDescription = document.getElementById('recipe-description-text');
const ingredientsList = document.getElementById('ingredients-list');
const instructionsList = document.getElementById('instructions-list');
const servingsInput = document.getElementById('servings');
const decreaseServings = document.getElementById('decrease-servings');
const increaseServings = document.getElementById('increase-servings');
const timeValue = document.getElementById('time-value');
const areaValue = document.getElementById('area-value');
const categoryValue = document.getElementById('category-value');
const loadingIndicator = document.getElementById('loading-indicator');
const featuredRecipesGrid = document.getElementById('featured-recipes-grid');
const categoriesContainer = document.getElementById('categories-container');
const categoriesGrid = document.getElementById('categories-grid');
const categoryTags = document.querySelectorAll('.category-tag');
const navHome = document.getElementById('nav-home');
const navCategories = document.getElementById('nav-categories');
const navRandom = document.getElementById('nav-random');
const navAbout = document.getElementById('nav-about');
const homeLink = document.getElementById('home-link');
const footerHome = document.getElementById('footer-home');
const footerCategories = document.getElementById('footer-categories');
const footerRandom = document.getElementById('footer-random');
const footerAbout = document.getElementById('footer-about');

// Current recipe being displayed
let currentRecipe = null;
let currentServings = 2;

// Initialize the application
function init() {
    // Event listeners
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    servingsInput.addEventListener('change', updateIngredientQuantities);
    decreaseServings.addEventListener('click', () => {
        if (parseInt(servingsInput.value) > 1) {
            servingsInput.value = parseInt(servingsInput.value) - 1;
            updateIngredientQuantities();
        }
    });
    increaseServings.addEventListener('click', () => {
        servingsInput.value = parseInt(servingsInput.value) + 1;
        updateIngredientQuantities();
    });
    
    // Navigation event listeners
    navHome.addEventListener('click', goToHomePage);
    homeLink.addEventListener('click', goToHomePage);
    footerHome.addEventListener('click', goToHomePage);
    
    navCategories.addEventListener('click', showCategories);
    footerCategories.addEventListener('click', showCategories);
    
    navRandom.addEventListener('click', getRandomRecipe);
    footerRandom.addEventListener('click', getRandomRecipe);
    
    // Category tags event listeners
    categoryTags.forEach(tag => {
        tag.addEventListener('click', () => {
            getRecipesByCategory(tag.dataset.category);
        });
    });

    // Load featured recipes on startup
    loadFeaturedRecipes();
    
    // Load categories
    loadCategories();
}

// Load featured recipes
async function loadFeaturedRecipes() {
    try {
        // Clear skeleton loading placeholders
        featuredRecipesGrid.innerHTML = '';
        
        // Show loading indicator
        showLoading();
        
        // Fetch some random recipes for the featured section
        const recipes = [];
        for (let i = 0; i < 4; i++) {
            const response = await fetch(`${API_BASE_URL}/random.php`);
            const data = await response.json();
            if (data.meals && data.meals.length > 0) {
                recipes.push(data.meals[0]);
            }
        }
        
        // Hide loading indicator
        hideLoading();
        
        // Display the recipes
        recipes.forEach(recipe => {
            const recipeCard = createRecipeCard(recipe);
            featuredRecipesGrid.appendChild(recipeCard);
        });
    } catch (error) {
        console.error('Error loading featured recipes:', error);
        hideLoading();
        showError('Failed to load featured recipes. Please try again later.');
    }
}

// Load categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/categories.php`);
        const data = await response.json();
        
        if (data.categories) {
            // Store categories for later use
            window.recipeCategories = data.categories;
        }
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

// Show categories page
async function showCategories(e) {
    e.preventDefault();
    
    // Update active navigation item
    setActiveNavItem('categories');
    
    // Show loading indicator
    showLoading();
    
    try {
        // Hide recipe details and welcome section
        recipeDetails.classList.add('hidden');
        document.querySelector('.welcome-section').classList.add('hidden');
        
        // Show categories container
        categoriesContainer.classList.remove('hidden');
        
        // Clear categories grid
        categoriesGrid.innerHTML = '';
        
        // If categories are already loaded, use them
        if (window.recipeCategories) {
            displayCategories(window.recipeCategories);
        } else {
            // Otherwise fetch categories
            const response = await fetch(`${API_BASE_URL}/categories.php`);
            const data = await response.json();
            
            if (data.categories) {
                window.recipeCategories = data.categories;
                displayCategories(data.categories);
            }
        }
        
        // Hide loading indicator
        hideLoading();
    } catch (error) {
        console.error('Error showing categories:', error);
        hideLoading();
        showError('Failed to load categories. Please try again later.');
    }
}

// Display categories
function displayCategories(categories) {
    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <div class="category-card-image">
                <img src="${category.strCategoryThumb}" alt="${category.strCategory}">
            </div>
            <div class="category-card-title">${category.strCategory}</div>
        `;
        
        categoryCard.addEventListener('click', () => {
            getRecipesByCategory(category.strCategory);
        });
        
        categoriesGrid.appendChild(categoryCard);
    });
}

// Get recipes by category
async function getRecipesByCategory(category) {
    try {
        // Show loading indicator
        showLoading();
        
        // Hide categories and recipe details
        categoriesContainer.classList.add('hidden');
        recipeDetails.classList.add('hidden');
        
        // Show welcome section for displaying results
        document.querySelector('.welcome-section').classList.remove('hidden');
        
        // Update featured recipes section title
        document.querySelector('.featured-recipes .section-title').textContent = `${category} Recipes`;
        
        // Clear featured recipes grid
        featuredRecipesGrid.innerHTML = '';
        
        // Fetch recipes by category
        const response = await fetch(`${API_BASE_URL}/filter.php?c=${category}`);
        const data = await response.json();
        
        if (data.meals) {
            // Display up to 8 recipes
            const recipesToShow = data.meals.slice(0, 8);
            
            // For each recipe, fetch full details
            for (const meal of recipesToShow) {
                const detailsResponse = await fetch(`${API_BASE_URL}/lookup.php?i=${meal.idMeal}`);
                const detailsData = await detailsResponse.json();
                
                if (detailsData.meals && detailsData.meals.length > 0) {
                    const recipeCard = createRecipeCard(detailsData.meals[0]);
                    featuredRecipesGrid.appendChild(recipeCard);
                }
            }
        }
        
        // Hide loading indicator
        hideLoading();
    } catch (error) {
        console.error(`Error getting recipes for category ${category}:`, error);
        hideLoading();
        showError(`Failed to load ${category} recipes. Please try again later.`);
    }
}

// Create a recipe card element
function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    // Get a short description (first 100 characters of instructions)
    const shortDescription = recipe.strInstructions 
        ? recipe.strInstructions.substring(0, 100) + '...'
        : 'No description available.';
    
    card.innerHTML = `
        <div class="recipe-card-image">
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
        </div>
        <div class="recipe-card-content">
            <h3 class="recipe-card-title">${recipe.strMeal}</h3>
            <span class="recipe-card-category">${recipe.strCategory || 'Uncategorized'}</span>
            <p class="recipe-card-description">${shortDescription}</p>
            <div class="recipe-card-meta">
                <span><i class="fas fa-globe-americas"></i> ${recipe.strArea || 'Unknown'}</span>
                <span><i class="fas fa-utensils"></i> View Recipe</span>
            </div>
        </div>
    `;
    
    // Add click event to view the full recipe
    card.addEventListener('click', () => {
        displayRecipeById(recipe.idMeal);
    });
    
    return card;
}

// Handle search functionality
async function handleSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showError('Please enter a recipe name to search.');
        return;
    }

    try {
        // Show loading indicator
        showLoading();
        
        // Fetch recipes by name
        const response = await fetch(`${API_BASE_URL}/search.php?s=${query}`);
        const data = await response.json();
        
        // Hide loading indicator
        hideLoading();
        
        if (data.meals && data.meals.length > 0) {
            // Display the first recipe
            displayRecipe(data.meals[0]);
        } else {
            showError(`No recipes found for "${query}". Try another search term.`);
        }
    } catch (error) {
        console.error('Error searching for recipes:', error);
        hideLoading();
        showError('An error occurred while searching. Please try again later.');
    }
}

// Get a random recipe
async function getRandomRecipe(e) {
    if (e) e.preventDefault();
    
    try {
        // Show loading indicator
        showLoading();
        
        // Fetch a random recipe
        const response = await fetch(`${API_BASE_URL}/random.php`);
        const data = await response.json();
        
        // Hide loading indicator
        hideLoading();
        
        if (data.meals && data.meals.length > 0) {
            // Display the recipe
            displayRecipe(data.meals[0]);
        } else {
            showError('Failed to get a random recipe. Please try again.');
        }
    } catch (error) {
        console.error('Error getting random recipe:', error);
        hideLoading();
        showError('An error occurred while getting a random recipe. Please try again later.');
    }
}

// Display recipe by ID
async function displayRecipeById(id) {
    try {
        // Show loading indicator
        showLoading();
        
        // Fetch recipe details
        const response = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
        const data = await response.json();
        
        // Hide loading indicator
        hideLoading();
        
        if (data.meals && data.meals.length > 0) {
            // Display the recipe
            displayRecipe(data.meals[0]);
        } else {
            showError('Failed to load recipe details. Please try again.');
        }
    } catch (error) {
        console.error('Error displaying recipe by ID:', error);
        hideLoading();
        showError('An error occurred while loading the recipe. Please try again later.');
    }
}

// Display a recipe
function displayRecipe(recipe) {
    currentRecipe = recipe;
    
    // Hide welcome section and categories
    document.querySelector('.welcome-section').classList.add('hidden');
    categoriesContainer.classList.add('hidden');
    
    // Show recipe details
    recipeDetails.classList.remove('hidden');
    
    // Set recipe details
    recipeName.textContent = recipe.strMeal;
    recipeImage.src = recipe.strMealThumb;
    recipeImage.alt = recipe.strMeal;
    recipeDescription.textContent = recipe.strInstructions;
    
    // Set meta information
    timeValue.textContent = 'Varies';
    areaValue.textContent = recipe.strArea || 'Unknown';
    categoryValue.textContent = recipe.strCategory || 'Uncategorized';
    
    // Reset servings to default
    currentServings = 2;
    servingsInput.value = currentServings;
    
    // Display ingredients
    displayIngredients(recipe);
    
    // Display instructions
    displayInstructions(recipe);
    
    // Scroll to recipe details
    recipeDetails.scrollIntoView({ behavior: 'smooth' });
}

// Display ingredients
function displayIngredients(recipe) {
    ingredientsList.innerHTML = '';
    
    // TheMealDB API stores ingredients and measures in numbered properties
    // from 1 to 20 (strIngredient1, strMeasure1, etc.)
    const ingredients = [];
    
    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim() !== '') {
            ingredients.push({
                name: ingredient,
                measure: measure || '',
                quantity: 1 // Default quantity for scaling
            });
        }
    }
    
    ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        
        // Extract numeric part of measurement if possible
        const measurementParts = parseQuantityAndUnit(ingredient.measure);
        
        if (measurementParts.quantity) {
            ingredient.quantity = measurementParts.quantity;
            ingredient.unit = measurementParts.unit;
            
            li.innerHTML = `
                <span class="ingredient-quantity">${formatQuantity(measurementParts.quantity)}</span>
                ${measurementParts.unit} ${ingredient.name}
            `;
        } else {
            li.innerHTML = `
                <span class="ingredient-quantity">${ingredient.measure || ''}</span>
                ${ingredient.name}
            `;
        }
        
        ingredientsList.appendChild(li);
    });
    
    // Store ingredients for scaling
    currentRecipe.ingredients = ingredients;
}

// Parse quantity and unit from measurement string
function parseQuantityAndUnit(measure) {
    if (!measure || measure.trim() === '') {
        return { quantity: null, unit: '' };
    }
    
    // Handle common fractions
    measure = measure.replace('¼', '0.25')
                     .replace('½', '0.5')
                     .replace('¾', '0.75')
                     .replace('⅓', '0.33')
                     .replace('⅔', '0.67');
    
    // Try to extract numeric part
    const numericRegex = /^(\d*\.?\d+|\d+\/\d+)\s*(.*)$/;
    const match = measure.match(numericRegex);
    
    if (match) {
        let quantity = match[1];
        const unit = match[2].trim();
        
        // Handle fractions like 1/2
        if (quantity.includes('/')) {
            const [numerator, denominator] = quantity.split('/');
            quantity = parseFloat(numerator) / parseFloat(denominator);
        } else {
            quantity = parseFloat(quantity);
        }
        
        return { quantity, unit };
    }
    
    return { quantity: null, unit: measure };
}

// Display instructions
function displayInstructions(recipe) {
    instructionsList.innerHTML = '';
    
    // Split instructions by periods or numbered steps
    let instructions = recipe.strInstructions
        .split(/\.\s+|\n+|(?:\d+\.\s*)/)
        .filter(step => step.trim() !== '');
    
    instructions.forEach(instruction => {
        if (instruction.trim()) {
            const li = document.createElement('li');
            li.textContent = instruction.trim() + '.';
            instructionsList.appendChild(li);
        }
    });
}

// Update ingredient quantities based on servings
function updateIngredientQuantities() {
    if (!currentRecipe || !currentRecipe.ingredients) return;
    
    const newServings = parseInt(servingsInput.value);
    const ratio = newServings / currentServings;
    
    const quantityElements = ingredientsList.querySelectorAll('.ingredient-quantity');
    
    currentRecipe.ingredients.forEach((ingredient, index) => {
        if (ingredient.quantity && !isNaN(ingredient.quantity)) {
            const newQuantity = ingredient.quantity * ratio;
            if (quantityElements[index]) {
                quantityElements[index].textContent = formatQuantity(newQuantity);
            }
        }
    });
}

// Format quantity for display
function formatQuantity(quantity) {
    // Handle fractions for better readability
    if (quantity === 0.25) return "¼";
    if (quantity === 0.5) return "½";
    if (quantity === 0.75) return "¾";
    if (quantity === 0.33 || quantity === 1/3) return "⅓";
    if (quantity === 0.67 || quantity === 2/3) return "⅔";
    
    // Round to 2 decimal places if needed
    return Number.isInteger(quantity) ? quantity : quantity.toFixed(2).replace(/\.00$/, '');
}

// Go to home page
function goToHomePage(e) {
    if (e) e.preventDefault();
    
    // Update active navigation item
    setActiveNavItem('home');
    
    // Hide recipe details and categories
    recipeDetails.classList.add('hidden');
    categoriesContainer.classList.add('hidden');
    
    // Show welcome section
    document.querySelector('.welcome-section').classList.remove('hidden');
    
    // Reset search input
    searchInput.value = '';
    
    // Reset featured recipes title
    document.querySelector('.featured-recipes .section-title').textContent = 'Popular Recipes';
    
    // Reload featured recipes
    loadFeaturedRecipes();
}

// Set active navigation item
function setActiveNavItem(item) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
    });
    
    // Add active class to selected item
    switch (item) {
        case 'home':
            navHome.classList.add('active');
            break;
        case 'categories':
            navCategories.classList.add('active');
            break;
        case 'random':
            navRandom.classList.add('active');
            break;
        case 'about':
            navAbout.classList.add('active');
            break;
    }
}

// Show loading indicator
function showLoading() {
    loadingIndicator.classList.remove('hidden');
}

// Hide loading indicator
function hideLoading() {
    loadingIndicator.classList.add('hidden');
}

// Show error message
function showError(message) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    // Add to body
    document.body.appendChild(errorDiv);
    
    // Show with animation
    setTimeout(() => {
        errorDiv.classList.add('show');
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.classList.remove('show');
        setTimeout(() => {
            errorDiv.remove();
        }, 300);
    }, 5000);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);