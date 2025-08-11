<?php
session_start();
header('Content-Type: application/json'); // সবসময় JSON রিটার্ন হবে

include 'db.php';

// Error হলে JSON আকারে রিটার্ন
function send_response($status, $message) {
    echo json_encode(['status' => $status, 'message' => $message]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (!$email || !$password) {
        send_response('error', 'Both fields required');
    }

    // Query prepare
    if (!$stmt = $conn->prepare("SELECT id, username, password FROM users WHERE email = ?")) {
        send_response('error', 'Database error: ' . $conn->error);
    }

    $stmt->bind_param("s", $email);
    if (!$stmt->execute()) {
        send_response('error', 'Query failed: ' . $stmt->error);
    }

    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        $stmt->bind_result($id, $username, $hashed_password);
        $stmt->fetch();

        if (password_verify($password, $hashed_password)) {
            $_SESSION['user_id'] = $id;
            $_SESSION['username'] = $username;
            send_response('success', 'Login successful');
        } else {
            send_response('error', 'Invalid password');
        }
    } else {
        send_response('error', 'Email not found');
    }

    $stmt->close();
    $conn->close();

} else {
    send_response('error', 'Invalid request');
}
?>
