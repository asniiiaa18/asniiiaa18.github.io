document.addEventListener('DOMContentLoaded', function () {
    const tableBody = document.getElementById('bookingTableBody');

    // Hanya jalankan jika tabel ada di halaman ini
    if (tableBody) {
        let dummyBookings = [
            { id: 1, nama: 'Budi Santoso', layanan: 'Potong Rambut', tanggal: '2025-07-10', waktu: '10:00' },
            { id: 2, nama: 'Ani Lestari', layanan: 'Creambath', tanggal: '2025-07-10', waktu: '11:00' },
            { id: 3, nama: 'Citra Dewi', layanan: 'Manicure', tanggal: '2025-07-11', waktu: '13:00' },
            { id: 4, nama: 'Eko Prasetyo', layanan: 'Potong Rambut', tanggal: '2025-07-11', waktu: '14:00' }
        ];

        const totalBookingSpan = document.getElementById('totalBooking');

        function renderTable() {
            tableBody.innerHTML = '';
            if (dummyBookings.length === 0) {
                tableBody.innerHTML = `<tr><td colspan="5" class="text-center">Tidak ada data booking.</td></tr>`;
            } else {
                dummyBookings.forEach(booking => {
                    const row = document.createElement('tr');
                    row.setAttribute('data-id', booking.id);
                    row.innerHTML = `
                        <td>${booking.nama}</td>
                        <td>${booking.layanan}</td>
                        <td>${booking.tanggal}</td>
                        <td>${booking.waktu}</td>
                        <td>
                            <button class="btn btn-warning btn-sm edit-btn">Edit</button>
                            <button class="btn btn-danger btn-sm delete-btn">Delete</button>
                        </td>
                    `;
                    tableBody.appendChild(row);
                });
            }
            totalBookingSpan.textContent = dummyBookings.length;
        }

        tableBody.addEventListener('click', function(event) {
            // Aksi untuk tombol delete
            if (event.target.classList.contains('delete-btn')) {
                const row = event.target.closest('tr');
                const bookingId = parseInt(row.getAttribute('data-id'));
                
                // Hapus dari array (simulasi)
                dummyBookings = dummyBookings.filter(b => b.id !== bookingId);
                
                // Animasi fade out
                row.style.transition = 'opacity 0.5s ease';
                row.style.opacity = '0';
                
                setTimeout(() => {
                    renderTable(); // Gambar ulang tabel setelah data dihapus
                }, 500);
            }
            // Aksi untuk tombol edit (hanya simulasi)
            if (event.target.classList.contains('edit-btn')) {
                alert('Fitur edit belum diimplementasikan.');
            }
        });
        // Tambahkan ini di akhir file js/admin.js
        const logoutButton = document.getElementById('logoutButton');
        if(logoutButton) {
            logoutButton.addEventListener('click', function() {
                // Hapus status login dari sessionStorage
                sessionStorage.removeItem('isLoggedIn');
                // Arahkan kembali ke halaman login
                window.location.href = 'login.html';
            });
        }
        renderTable();
    }
});