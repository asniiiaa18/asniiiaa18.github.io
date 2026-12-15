document.addEventListener('DOMContentLoaded', function () {
    // Tentukan username dan password yang benar di sini
    const USERNAME_BENAR = 'admin';
    const PASSWORD_BENAR = 'salon123';

    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    // Pastikan form ada sebelum menambahkan event listener
    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            // Mencegah form mengirim data secara default
            event.preventDefault();

            // Ambil nilai yang diinput pengguna
            const usernameInput = document.getElementById('username').value;
            const passwordInput = document.getElementById('password').value;

            // Cek apakah username dan password cocok
            if (usernameInput === USERNAME_BENAR && passwordInput === PASSWORD_BENAR) {
                // Jika berhasil:
                // 1. Simpan status login di sessionStorage
                sessionStorage.setItem('isLoggedIn', 'true');
                
                // 2. Arahkan ke halaman admin
                window.location.href = 'admin.html';

            } else {
                // Jika gagal, tampilkan pesan error
                errorMessage.textContent = 'Username atau password salah!';
                errorMessage.classList.remove('d-none');
            }
        });
    }
});