<?php
// programare.php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';
 // ajustează calea dacă e nevoie

// ===== CONFIGURARE =====
$toEmail = 'david.altafini@gmail.com';      // <-- pune aici emailul tău
$toName  = 'Petrica Iscusitul';         // numele tău / brandului

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Preluare câmpuri formular
    $nume    = trim($_POST['nume'] ?? '');
    $telefon = trim($_POST['telefon'] ?? '');
    $email   = trim($_POST['email'] ?? '');
    $mesaj   = trim($_POST['mesaj'] ?? '');

    // Validare simplă
    if ($nume === '' || $telefon === '' || $email === '' || $mesaj === '') {
        die('Te rugăm să completezi toate câmpurile obligatorii.');
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die('Adresa de email nu este validă.');
    }

    $mail = new PHPMailer(true);

    try {
        // ===== SETĂRI SMTP (completezi cu providerul tău) =====
        $mail->isSMTP();
        $mail->Host       = 'smtp.exemplu.ro';   // ex: smtp.gmail.com
        $mail->SMTPAuth   = true;
        $mail->Username   = 'user@exemplu.ro';   // utilizator SMTP
        $mail->Password   = 'parola_ta';         // parola / app password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; // sau PHPMailer::ENCRYPTION_SMTPS
        $mail->Port       = 587;                 // 465 pentru SSL

        // ===== DATE EMAIL =====
        $mail->setFrom('no-reply@exemplu.ro', 'Formular Programare');
        $mail->addAddress($toEmail, $toName);
        $mail->addReplyTo($email, $nume);

        $mail->Subject = 'Programare nouă de pe site';
        $mail->isHTML(true);

        $body  = "<h2>Programare nouă</h2>";
        $body .= "<p><strong>Nume:</strong> " . htmlspecialchars($nume) . "</p>";
        $body .= "<p><strong>Telefon:</strong> " . htmlspecialchars($telefon) . "</p>";
        $body .= "<p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>";
        $body .= "<p><strong>Mesaj:</strong><br>" . nl2br(htmlspecialchars($mesaj)) . "</p>";

        $mail->Body = $body;

        // Trimite
        $mail->send();

        // Răspuns simplu – poți face redirect la o pagină de succes
        echo 'Cererea a fost trimisă cu succes. Îți vom răspunde cât mai curând!';

    } catch (Exception $e) {
        // Eroare la trimitere
        echo 'A apărut o eroare la trimiterea emailului: ' . $mail->ErrorInfo;
    }

} else {
    // dacă cineva accesează direct programare.php
    header('Location: index.html');
    exit;
}
