document.addEventListener('DOMContentLoaded', function () {
    const bookingForm = document.getElementById('bookingForm');
    // Pastikan form ada sebelum menambahkan event listener
    if (bookingForm) {
        const confirmationModal = new bootstrap.Modal(document.getElementById('confirmationModal'));
        
        bookingForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const nama = document.getElementById('namaPengguna').value;
            const layanan = document.getElementById('pilihanLayanan').value;
            const tanggal = document.getElementById('tanggalBooking').value;
            const waktu = document.getElementById('waktuBooking').value;
            const kontak = document.getElementById('kontak').value;

            // Validasi sederhana
            if (!nama || !layanan || !tanggal || !waktu || !kontak) {
                document.getElementById('modalTitle').innerText = '⚠️ Gagal!';
                document.getElementById('modalBody').innerText = 'Harap lengkapi semua field yang tersedia.';
            } else {
                document.getElementById('modalTitle').innerText = '✅ Booking Berhasil!';
                document.getElementById('modalBody').innerHTML = `
                    Terima kasih, <strong>${nama}</strong>! <br>
                    Booking Anda untuk layanan <strong>${layanan}</strong> pada tanggal <strong>${tanggal}</strong> jam <strong>${waktu}</strong> telah kami terima.
                `;
                bookingForm.reset();
            }
            
            confirmationModal.show();
        });
    }
});