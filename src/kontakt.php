<?php
// Kontaktformular: sendet die Anfrage mit optionalen Fotos an info@nb-wohnen.de.
const EMPFAENGER = 'info@nb-wohnen.de';
const ABSENDER = 'info@nb-wohnen.de'; // Absender der eigenen Domain, damit die Mail nicht als Spam abgewiesen wird
const MAX_FOTOS = 3;
const MAX_BYTES = 8 * 1024 * 1024;
const TYPEN = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/heic' => 'heic', 'image/heif' => 'heif'];

function antwort(bool $ok, string $text, int $status = 200): void {
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $text]);
    } elseif ($ok) {
        header('Location: kontakt-danke.html', true, 303);
    } else {
        http_response_code($status);
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kontakt</title><p>'
            . htmlspecialchars($text) . '</p><p><a href="kontakt.html">Zurück zum Formular</a></p>';
    }
    exit;
}

function zeile(string $s): string {
    return trim(preg_replace('/[\r\n\x00-\x1f]+/', ' ', $s));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: kontakt.html', true, 303);
    exit;
}
if (empty($_POST) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    antwort(false, 'Die Fotos sind zusammen zu groß. Bitte senden Sie weniger oder kleinere Fotos.', 413);
}
// Honeypot: Menschen lassen dieses unsichtbare Feld leer.
if (($_POST['website'] ?? '') !== '') {
    antwort(true, 'Vielen Dank, Ihre Nachricht ist bei uns angekommen.');
}

$name = zeile($_POST['name'] ?? '');
$email = zeile($_POST['email'] ?? '');
$telefon = zeile($_POST['telefon'] ?? '');
$nachricht = trim($_POST['nachricht'] ?? '');

if ($name === '' || $nachricht === '' || strlen($name) > 240 || strlen($nachricht) > 20000 || strlen($telefon) > 60) {
    antwort(false, 'Bitte geben Sie Ihren Namen und Ihr Anliegen an.', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwort(false, 'Bitte geben Sie eine gültige E-Mail-Adresse an.', 422);
}
if (empty($_POST['einwilligung'])) {
    antwort(false, 'Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.', 422);
}

$anhaenge = [];
$f = $_FILES['fotos'] ?? null;
if ($f && is_array($f['name'])) {
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    foreach ($f['error'] as $i => $err) {
        if ($err === UPLOAD_ERR_NO_FILE) continue;
        if ($err !== UPLOAD_ERR_OK || $f['size'][$i] > MAX_BYTES) {
            antwort(false, 'Ein Foto ist zu groß (maximal 8 MB je Foto).', 413);
        }
        if (count($anhaenge) >= MAX_FOTOS) {
            antwort(false, 'Bitte senden Sie höchstens ' . MAX_FOTOS . ' Fotos.', 422);
        }
        $typ = $finfo->file($f['tmp_name'][$i]);
        if (!isset(TYPEN[$typ])) {
            antwort(false, 'Bitte senden Sie Fotos als JPG, PNG, WebP oder HEIC.', 422);
        }
        $anhaenge[] = ['name' => 'foto-' . (count($anhaenge) + 1) . '.' . TYPEN[$typ], 'typ' => $typ, 'daten' => file_get_contents($f['tmp_name'][$i])];
    }
}

$text = "Neue Anfrage über die Website\n\n"
    . "Name: $name\nE-Mail: $email\nTelefon: " . ($telefon ?: '-') . "\nFotos: " . count($anhaenge) . "\n\n"
    . "Anliegen:\n$nachricht\n";

$grenze = 'nb-' . bin2hex(random_bytes(12));
$kopf = [
    'From: NB Wohnen Website <' . ABSENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $grenze . '"',
];
$body = "--$grenze\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($text));
foreach ($anhaenge as $a) {
    $body .= "--$grenze\r\nContent-Type: {$a['typ']}; name=\"{$a['name']}\"\r\nContent-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename=\"{$a['name']}\"\r\n\r\n" . chunk_split(base64_encode($a['daten']));
}
$body .= "--$grenze--\r\n";

preg_match('/^.{0,60}/us', $name, $m);
$kurzname = $m[0] ?? '';
$betreff = '=?UTF-8?B?' . base64_encode('Anfrage über die Website: ' . $kurzname) . '?=';
if (!mail(EMPFAENGER, $betreff, $body, implode("\r\n", $kopf), '-f' . ABSENDER)) {
    antwort(false, 'Die Nachricht konnte nicht gesendet werden. Bitte rufen Sie uns an: 0611 300269.', 500);
}
antwort(true, 'Vielen Dank, Ihre Nachricht ist bei uns angekommen. Wir melden uns bei Ihnen.');
