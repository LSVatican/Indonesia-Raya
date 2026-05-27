// Inisialisasi EmailJS
(function() {
    emailjs.init("jhX0MihP83DAqt6BU"); 
})();

let kodeGenerasi = "";
let emailUser = "";

// Fungsi generate 6 digit angka acak
function buatKodeAcak() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function mintaKode() {
    const emailInput = document.getElementById('email-input').value;
    
    if (!emailInput || !emailInput.includes('@')) {
        alert('Masukkan email yang valid!');
        return;
    }

    emailUser = emailInput;
    kodeGenerasi = buatKodeAcak(); // Buat OTP

    // Parameter yang dikirim ke template EmailJS
    const dataEmail = {
        to_email: emailUser,
        otp_code: kodeGenerasi
    };

    alert('Sedang mengirim kode, mohon tunggu...');

    // Kirim email lewat EmailJS
    emailjs.send("service_m6ev4wi", "template_z9yisix", dataEmail)
        .then(function() {
            alert('Kode verifikasi berhasil dikirim ke ' + emailUser);
            // Pindah Pop-up
            document.getElementById('popup-email').classList.remove('active');
            document.getElementById('popup-kode').classList.add('active');
        }, function(error) {
            alert('Gagal mengirim email. Error: ' + JSON.stringify(error));
        });
}

function verifikasiKode() {
    const inputKode = document.getElementById('kode-input').value;

    if (inputKode === kodeGenerasi) {
        alert('Verifikasi Berhasil!');
        // Sembunyikan pop-up kode dan munculkan konten utama website
        document.getElementById('popup-kode').classList.remove('active');
        document.querySelector('.main-content').style.display = 'block';
    } else {
        alert('Kode salah atau tidak sesuai! Silakan coba lagi.');
    }
}

function kembaliKeEmail() {
    // Balik ke pop-up email jika salah input email
    document.getElementById('popup-kode').classList.remove('active');
    document.getElementById('popup-email').classList.add('active');
}
