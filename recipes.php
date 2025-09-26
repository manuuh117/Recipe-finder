<?php
require_once 'db.php';

// Add new recipe
if (isset($_POST['action']) && $_POST['action'] === 'add_recipe') {
    if (!isset($_SESSION['user_id'])) {
        echo json_encode(['success' => false, 'message' => 'Not logged in']);
        exit;
    }
    // Add at the top of recipes.php
     error_log("Recipe Submission: " . print_r($_POST, true));
    $name = $_POST['name'];
    $ingredients = implode(',', $_POST['ingredients']);
    $instructions = $_POST['instructions'];
    $image = $_POST['image'] ?: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80';
    $author_id = $_SESSION['user_id'];
    
    $stmt = $conn->prepare("INSERT INTO recipes (name, ingredients, instructions, image, author_id) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssi", $name, $ingredients, $instructions, $image, $author_id);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Recipe added successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to add recipe']);
    }
    exit;
}

// Get recipes
if (isset($_GET['action']) && $_GET['action'] === 'get_recipes') {
    $search = $_GET['search'] ?? '';
    $author_id = $_GET['author_id'] ?? null;
    
    $sql = "SELECT r.*, u.username AS author_name FROM recipes r 
            JOIN users u ON r.author_id = u.id";
    
    if (!empty($search)) {
        $sql .= " WHERE r.ingredients LIKE ?";
        $param = "%$search%";
    } elseif ($author_id) {
        $sql .= " WHERE r.author_id = ?";
        $param = $author_id;
    } else {
        $sql .= " ORDER BY r.created_at DESC LIMIT 6";
    }
    
    $stmt = $conn->prepare($sql);
    
    if (!empty($search)) {
        $stmt->bind_param("s", $param);
    } elseif ($author_id) {
        $stmt->bind_param("i", $param);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $recipes = [];
    
    while ($row = $result->fetch_assoc()) {
        $row['ingredients'] = explode(',', $row['ingredients']);
        $recipes[] = $row;
    }
    
    echo json_encode($recipes);
    exit;
}
?>