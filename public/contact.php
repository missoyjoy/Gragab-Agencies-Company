<?php
/*
  Contact form handler for HostAfrica (Apache + PHP).
  The React contact form POSTs JSON here; this emails the enquiry to the company.
*/

const TO_EMAIL   = 'gragab2006@yahoo.co.uk';
const FROM_EMAIL = 'no-reply@gragabagencies.co.ke';
const ALLOWED_ORIGINS = [
    'https://gragabagencies.co.ke',
    'https://www.gragabagencies.co.ke',
    'https://gragab-agencies-company.vercel.app',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
}
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
if ($origin !== '' && !in_array($origin, ALLOWED_ORIGINS, true)) { http_response_code(403); echo '{"ok":false}'; exit; }

// Simple per-IP rate limit: 5 messages per 10 minutes
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/gragab_rl_' . md5($ip);
$now = time();
$hits = is_file($rlFile) ? array_filter(explode(',', (string) @file_get_contents($rlFile)), fn($t) => $t > $now - 600) : [];
if (count($hits) >= 5) { http_response_code(429); echo '{"ok":false,"error":"Too many messages"}'; exit; }
$hits[] = $now;
@file_put_contents($rlFile, implode(',', $hits));

$data = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($data)) { $data = $_POST; }

$clean = fn($v, $max = 200) => mb_substr(trim(str_replace(["\r", "\n"], ' ', strip_tags((string) ($v ?? '')))), 0, $max);
$name    = $clean($data['name'] ?? '');
$email   = $clean($data['email'] ?? '');
$phone   = $clean($data['phone'] ?? '', 50);
$type    = $clean($data['type'] ?? 'Enquiry', 60);
$service = $clean($data['service'] ?? '');
$date    = $clean($data['date'] ?? '', 40);
$time    = $clean($data['time'] ?? '', 40);
$subject = $clean($data['_subject'] ?? ('Website ' . $type), 150);
$message = mb_substr(trim(strip_tags((string) ($data['message'] ?? ''))), 0, 5000);

if ($name === '' || ($email === '' && $phone === '') || ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))) {
    http_response_code(422);
    echo '{"ok":false,"error":"Please give your name and a valid email or phone."}';
    exit;
}

$body = "New {$type} from the website\n\n"
      . "Name: {$name}\n"
      . "Email: {$email}\n"
      . "Phone: {$phone}\n"
      . ($service !== '' ? "Service: {$service}\n" : '')
      . ($date !== '' ? "Preferred date: {$date}\n" : '')
      . ($time !== '' ? "Preferred time: {$time}\n" : '')
      . "\nMessage:\n{$message}\n";

$headers = [
    'From: Gragab Agencies Website <' . FROM_EMAIL . '>',
    'Content-Type: text/plain; charset=UTF-8',
];
if ($email !== '') { $headers[] = 'Reply-To: ' . $name . ' <' . $email . '>'; }

$ok = mail(TO_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

http_response_code($ok ? 200 : 500);
echo json_encode(['ok' => $ok]);
