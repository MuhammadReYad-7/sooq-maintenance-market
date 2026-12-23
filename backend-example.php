<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

$pdo = new PDO(
    'mysql:host=localhost;dbname=sooq_maintenance;charset=utf8mb4',
    'root',
    '',
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

$action = $_GET['action'] ?? '';

if ($action === 'createBooking') {
    $input = json_decode(file_get_contents('php://input'), true) ?: [];
    $code = 'SQ-' . random_int(1000, 9999);

    $statement = $pdo->prepare(
        'INSERT INTO bookings (code, customer_name, phone, service, details, transfer_fee)
         VALUES (:code, :customer_name, :phone, :service, :details, :transfer_fee)' 
    );
    $statement->execute([
        'code' => $code,
        'customer_name' => trim($input['name'] ?? ''),
        'phone' => trim($input['phone'] ?? ''),
        'service' => trim($input['service'] ?? ''),
        'details' => trim($input['details'] ?? ''),
        'transfer_fee' => random_int(100, 200)
    ]);

    echo json_encode(['success' => true, 'code' => $code], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($action === 'trackBooking') {
    $code = trim($_GET['code'] ?? '');
    $statement = $pdo->prepare('SELECT code, service, status, transfer_fee, created_at FROM bookings WHERE code = :code');
    $statement->execute(['code' => $code]);
    $booking = $statement->fetch(PDO::FETCH_ASSOC);

    echo json_encode(['success' => $booking !== false, 'booking' => $booking], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(404);
echo json_encode(['success' => false, 'message' => 'Action not found'], JSON_UNESCAPED_UNICODE);
