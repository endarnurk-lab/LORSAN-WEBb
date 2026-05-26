document.addEventListener('DOMContentLoaded', () => {
    // 1. Menu Navigasi Mobile (Hamburger Menu)
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if(mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('is-active');
        });
    }

    if(navLinks) {
        navLinks.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    }

    // 2. Interaksi Tombol Gabung di index.html
    const btnGabung = document.getElementById('btn-gabung');
    if(btnGabung) {
        btnGabung.addEventListener('click', () => {
            // Mengarahkan pengguna ke halaman daftar.html
            window.location.href = 'daftar.html';
        });
    }

    // 3. Pengiriman Formulir Pendaftaran ke WhatsApp di daftar.html
    const formPendaftaran = document.getElementById('form-pendaftaran');
    if(formPendaftaran) {
        formPendaftaran.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah halaman memuat ulang (refresh)
            
            // ==========================================
            // GANTI DENGAN NOMOR WHATSAPP ANDA (ADMIN)
            // Gunakan format internasional (62) tanpa tanda plus (+) atau angka 0 di depan
            // Contoh: Jika nomor Anda 0812-3456-7890, tulis: 6281234567890
            // ==========================================
            const nomorWhatsApp = "6289519528951"; 
            
            // Mengambil nilai yang diisi pendaftar
            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            const telepon = document.getElementById('telepon').value;
            const alasan = document.getElementById('alasan').value;

            // Membuat format pesan yang akan dikirim (Gunakan %0A untuk enter/baris baru)
            const teksPesan = `Halo Admin KreatifHub, saya ingin bergabung dengan komunitas.%0A%0A*Berikut Data Diri Saya:*%0A- *Nama:* ${nama}%0A- *Email:* ${email}%0A- *No. WA:* ${telepon}%0A- *Alasan Bergabung:* ${alasan}%0A%0AMohon informasi selanjutnya. Terima kasih!`;

            // Membuat tautan WhatsApp
            const linkWhatsApp = `https://wa.me/${nomorWhatsApp}?text=${teksPesan}`;

            // Membuka WhatsApp di tab baru
            window.open(linkWhatsApp, '_blank');
            
            // Mereset isi formulir setelah diklik
            formPendaftaran.reset();
        });
    }

    // 4. Animasi Muncul Saat Scroll (Untuk index.html)
    const fadeElements = document.querySelectorAll('.card, .grid-item');
    if(fadeElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(el => {
            el.style.opacity = 0;
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease-out';
            observer.observe(el);
        });
    }
});