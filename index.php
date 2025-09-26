<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Recipe Finder Pro</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/styles.css">
</head>
<body>
    <!-- Header -->
    <header>
        <div class="header-content">
            <h1><i class="fas fa-utensils"></i> Recipe Finder </h1>
            <div class="nav-buttons">
                <div id="user-info" class="user-info">
                    <div class="user-avatar" id="user-avatar">U</div>
                    <span id="username-display">User</span>
                </div>
                <button class="nav-btn" id="login-btn">
                    <i class="fas fa-user"></i> Login
                </button>
                <button class="nav-btn" id="logout-btn">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <div class="container">
        <!-- Content Tabs -->
        <div class="content-tabs">
            <button class="content-tab active" data-tab="find">Find Recipes</button>
            <button class="content-tab" data-tab="publish">Publish Recipe</button>
            <button class="content-tab" data-tab="my-recipes">My Recipes</button>
        </div>

        <!-- Find Recipes Section -->
        <div id="find-section" class="content-section active">
            <div class="search-section">
                <form class="search__form" id="search-form">
                    <div class="form-group">
                        <label for="ingredients"><i class="fas fa-carrot"></i> Ingredients</label>
                        <input type="text" id="ingredients" placeholder="Enter ingredients (e.g., eggs, milk, flour)">
                    </div>
                    
                    <div class="btn-group">
                        <button type="submit">
                            <i class="fas fa-search"></i> Find Recipes
                        </button>
                        <button type="button" id="clear-search">
                            <i class="fas fa-times"></i> Clear
                        </button>
                    </div>
                </form>
            </div>

            <!-- Loading Spinner -->
            <div id="loading">
                <div class="spinner"></div>
                <p>Searching for delicious recipes...</p>
            </div>

            <!-- Recipe Grid -->
            <div class="recipe-grid" id="recipe-results">
                <!-- Recipe cards will be inserted here -->
            </div>
        </div>

        <!-- Publish Recipe Section -->
        <div id="publish-section" class="content-section">
            <div class="recipe-submission">
                <h2><i class="fas fa-plus-circle"></i> Share Your Recipe</h2>
                <form id="recipe-form">
                    <div class="form-group">
                        <label for="recipe-name">Recipe Name</label>
                        <input type="text" id="recipe-name" placeholder="Enter recipe name" required>
                    </div>
                    <div class="form-group">
                        <label for="recipe-ingredients">Ingredients (comma separated)</label>
                        <textarea id="recipe-ingredients" placeholder="Enter ingredients (e.g., eggs, milk, flour)" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="recipe-instructions">Instructions</label>
                        <textarea id="recipe-instructions" placeholder="Enter step-by-step instructions" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="recipe-image">Image URL</label>
                        <input type="text" id="recipe-image" placeholder="Enter image URL (optional)">
                    </div>
                    <button type="submit" class="submit-btn">Publish Recipe</button>
                </form>
            </div>
        </div>

        <!-- My Recipes Section -->
        <div id="my-recipes-section" class="content-section">
            <div class="recipe-grid" id="my-recipes-results">
                <!-- User's recipes will appear here -->
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer>
        <p>&copy; 2025 Recipe Finder Pro. All rights reserved.</p>
    </footer>

    <!-- Login Modal -->
    <div id="auth-modal" class="modal">
        <div class="modal-content">
            <span class="close-btn" id="close-auth-modal">&times;</span>
            <h2 class="form-title">Login to Your Account</h2>
            <div class="form-group">
                <label for="login-username">Username</label>
                <input type="text" id="login-username" placeholder="Enter your username">
            </div>
            <div class="form-group">
                <label for="login-password">Password</label>
                <input type="password" id="login-password" placeholder="Enter your password">
            </div>
            <button class="form-btn" id="login-submit">Login</button>
            <div class="form-footer">
                Don't have an account? <a href="#" id="show-register">Register</a>
            </div>
        </div>
    </div>

    <!-- Register Modal -->
    <div id="register-modal" class="modal">
        <div class="modal-content">
            <span class="close-btn" id="close-register-modal">&times;</span>
            <h2 class="form-title">Create an Account</h2>
            <div class="form-group">
                <label for="register-username">Username</label>
                <input type="text" id="register-username" placeholder="Choose a username">
            </div>
            <div class="form-group">
                <label for="register-password">Password</label>
                <input type="password" id="register-password" placeholder="Create a password">
            </div>
            <div class="form-group">
                <label for="register-email">Email (optional)</label>
                <input type="email" id="register-email" placeholder="Enter your email">
            </div>
            <button class="form-btn" id="register-submit">Register</button>
            <div class="form-footer">
                Already have an account? <a href="#" id="show-login">Login</a>
            </div>
        </div>
    </div>

    <script src="assets/script.js"></script>
</body>
</html>