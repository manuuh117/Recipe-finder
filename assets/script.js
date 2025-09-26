// DOM Elements
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const authModal = document.getElementById('auth-modal');
const registerModal = document.getElementById('register-modal');
const closeAuthModal = document.getElementById('close-auth-modal');
const closeRegisterModal = document.getElementById('close-register-modal');
const loginSubmit = document.getElementById('login-submit');
const registerSubmit = document.getElementById('register-submit');
const recipeForm = document.getElementById('recipe-form');
const userInfo = document.getElementById('user-info');
const usernameDisplay = document.getElementById('username-display');
const userAvatar = document.getElementById('user-avatar');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const contentTabs = document.querySelectorAll('.content-tab');
const contentSections = document.querySelectorAll('.content-section');
const searchForm = document.getElementById('search-form');
const clearSearchBtn = document.getElementById('clear-search');

// Current user
let currentUser = null;

// Event Listeners
loginBtn.addEventListener('click', () => authModal.style.display = 'flex');
closeAuthModal.addEventListener('click', () => authModal.style.display = 'none');
closeRegisterModal.addEventListener('click', () => registerModal.style.display = 'none');
loginSubmit.addEventListener('click', login);
registerSubmit.addEventListener('click', register);
recipeForm.addEventListener('submit', addRecipe);
logoutBtn.addEventListener('click', logout);
showRegister.addEventListener('click', () => {
    authModal.style.display = 'none';
    registerModal.style.display = 'flex';
});
showLogin.addEventListener('click', () => {
    registerModal.style.display = 'none';
    authModal.style.display = 'flex';
});
clearSearchBtn.addEventListener('click', clearSearch);
searchForm.addEventListener('submit', findRecipe);

// Content tab switching
contentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.getAttribute('data-tab');
        
        // Update active tab
        contentTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show active section
        contentSections.forEach(section => {
            if (section.id === `${tabName}-section`) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
        
        // Load user recipes if needed
        if (tabName === 'my-recipes' && currentUser) {
            loadUserRecipes();
        }
    });
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === authModal) authModal.style.display = 'none';
    if (e.target === registerModal) registerModal.style.display = 'none';
});

// Check login status on page load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    loadInitialRecipes();
});

// Function to check login status
function checkLoginStatus() {
    fetch('auth.php?action=check_login')
        .then(response => response.json())
        .then(data => {
            if (data.loggedIn) {
                currentUser = {
                    username: data.username,
                    id: data.user_id
                };
                updateUIForLoggedInUser();
            } else {
                updateUIForLoggedOutUser();
            }
        });
}

// Function to login
function login() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }
    
    const formData = new FormData();
    formData.append('action', 'login');
    formData.append('username', username);
    formData.append('password', password);
    
    fetch('auth.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            currentUser = {
                username: username,
                id: data.user_id
            };
            updateUIForLoggedInUser();
            authModal.style.display = 'none';
            alert(data.message);
        } else {
            alert(data.message);
        }
    });
}

// Function to register
function register() {
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    const email = document.getElementById('register-email').value;
    
    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }
    
    const formData = new FormData();
    formData.append('action', 'register');
    formData.append('username', username);
    formData.append('password', password);
    formData.append('email', email);
    
    fetch('auth.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            currentUser = {
                username: username
            };
            updateUIForLoggedInUser();
            registerModal.style.display = 'none';
            alert(data.message);
        } else {
            alert(data.message);
        }
    });
}

// Function to logout
function logout() {
    fetch('auth.php?action=logout')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                currentUser = null;
                updateUIForLoggedOutUser();
                alert('You have been logged out.');
            }
        });
}

// Function to update UI for logged in user
function updateUIForLoggedInUser() {
    loginBtn.style.display = 'none';
    logoutBtn.style.display = 'block';
    userInfo.style.display = 'flex';
    usernameDisplay.textContent = currentUser.username;
    userAvatar.textContent = currentUser.username.charAt(0).toUpperCase();
    
    // Show "My Recipes" tab
    document.querySelector('.content-tab[data-tab="my-recipes"]').style.display = 'block';
}

// Function to update UI for logged out user
function updateUIForLoggedOutUser() {
    loginBtn.style.display = 'block';
    logoutBtn.style.display = 'none';
    userInfo.style.display = 'none';
    
    // Hide "My Recipes" tab
    document.querySelector('.content-tab[data-tab="my-recipes"]').style.display = 'none';
    
    // Switch to Find Recipes tab
    contentTabs.forEach(t => t.classList.remove('active'));
    document.querySelector('.content-tab[data-tab="find"]').classList.add('active');
    
    contentSections.forEach(section => {
        if (section.id === 'find-section') {
            section.style.display = 'block';
        } else {
            section.style.display = 'none';
        }
    });
}

// Function to add a new recipe
function addRecipe(e) {
    e.preventDefault();
    
    if (!currentUser) {
        alert('Please login to add a recipe');
        return;
    }
    
    const name = document.getElementById('recipe-name').value;
    const ingredients = document.getElementById('recipe-ingredients').value.split(',').map(i => i.trim());
    const instructions = document.getElementById('recipe-instructions').value;
    const image = document.getElementById('recipe-image').value || 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80';
    
    const formData = new FormData();
    formData.append('action', 'add_recipe');
    formData.append('name', name);
    formData.append('ingredients', JSON.stringify(ingredients));
    formData.append('instructions', instructions);
    formData.append('image', image);
    formData.append('author_id', currentUser.id); // Add this line
    
    fetch('recipes.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            recipeForm.reset();
            alert(data.message);
            
            // Switch to My Recipes tab
            document.querySelector('.content-tab[data-tab="my-recipes"]').click();
            loadUserRecipes();
        } else {
            alert(data.message);
        }
    });
}

// Function to load initial recipes
function loadInitialRecipes() {
    fetch('recipes.php?action=get_recipes')
        .then(response => response.json())
        .then(recipes => {
            displayRecipes(recipes, 'recipe-results');
        });
}

// Function to load user's recipes
function loadUserRecipes() {
    if (!currentUser) return;
    
    fetch(`recipes.php?action=get_recipes&author_id=${currentUser.id}`)
        .then(response => response.json())
        .then(recipes => {
            displayRecipes(recipes, 'my-recipes-results');
        });
}

// Function to find recipes
function findRecipe(e) {
    e.preventDefault();
    const ingredientsInput = document.getElementById("ingredients").value;
    const recipeResults = document.getElementById("recipe-results");
    const loading = document.getElementById("loading");

    if (!ingredientsInput.trim()) {
        recipeResults.innerHTML = '<div class="no-results">Please enter some ingredients!</div>';
        return;
    }

    recipeResults.innerHTML = "";
    loading.style.display = "block";

    fetch(`recipes.php?action=get_recipes&search=${encodeURIComponent(ingredientsInput)}`)
        .then(response => response.json())
        .then(recipes => {
            if (recipes.length > 0) {
                displayRecipes(recipes, 'recipe-results');
            } else {
                recipeResults.innerHTML = `
                    <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px; background: rgba(255,255,255,0.9); border-radius: 20px;">
                        <h3 style="color: #ff5e62; margin-bottom: 15px;">No recipes found</h3>
                        <p>Try different ingredients or add your own recipe!</p>
                    </div>
                `;
            }
            loading.style.display = "none";
        });
}

// Function to display recipes
function displayRecipes(recipes, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    recipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        container.innerHTML += recipeCard;
    });
    
    if (recipes.length === 0) {
        container.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px; background: rgba(255,255,255,0.9); border-radius: 20px;">
                <h3 style="color: #ff5e62; margin-bottom: 15px;">No recipes found</h3>
                <p>Try adding your own recipe!</p>
            </div>
        `;
    }
}

// Function to create recipe card HTML
function createRecipeCard(recipe) {
    return `
        <div class="recipe-card">
            <img src="${recipe.image}" alt="${recipe.name}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                
                <div class="recipe-ingredients">
                    <h4><i class="fas fa-shopping-basket"></i> Ingredients</h4>
                    <ul class="ingredient-list">
                        ${recipe.ingredients.map(ingredient => 
                            `<li><i class="fas fa-check" style="color: #27ae60;"></i> ${ingredient}</li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="recipe-instructions">
                    <h4><i class="fas fa-list-ol"></i> Instructions</h4>
                    <p>${recipe.instructions}</p>
                </div>
                
                <p class="recipe-author">
                    <i class="fas fa-user"></i> Submitted by: ${recipe.author_name}
                </p>
            </div>
        </div>
    `;
}

// Function to clear search
function clearSearch() {
    document.getElementById("ingredients").value = "";
    document.getElementById("recipe-results").innerHTML = "";
    loadInitialRecipes();
}