document.addEventListener('DOMContentLoaded', function () {
    
    // Efek Navbar berubah warna saat di-scroll
    const navbar = document.querySelector('.navbar');
    // Hanya jalankan jika navbar ada di halaman ini
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Animasi Fade-in untuk section saat di-scroll
    const sections = document.querySelectorAll('.fade-in-section');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1 // Muncul saat 10% elemen terlihat
    });

    sections.forEach(section => {
        observer.observe(section);
    });
});