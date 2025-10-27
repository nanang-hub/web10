/* [PENTING] Menunggu Seluruh Halaman (DOM) Selesai Dimuat */
document.addEventListener("DOMContentLoaded", function() {
    
    // Inisialisasi AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        once: true,
    });

    // ===================================================
    // ===== 1. PENGAMBILAN ID & NAVIGASI =====
    // ===================================================

    // [PENTING] Mengambil ID dari URL
    // Cth: Jika URL-nya "detail.html?id=5", maka 'urlParams.get('id')' akan menghasilkan "5"
    const urlParams = new URLSearchParams(window.location.search);
    const wisataId = parseInt(urlParams.get('id')); // Ubah "5" (string) menjadi 5 (angka)
    
    // Mengambil elemen target di 'detail.html' untuk tombol navigasi
    const navContainer = document.getElementById('detail-nav-buttons');
    const counterContainer = document.getElementById('detail-counter');

    // [Logika Navigasi] Hanya tampilkan konter dan tombol "Lanjut/Mundur"
    // jika ID-nya berada dalam rentang 1 sampai 15 (data utama)
    if (wisataId >= 1 && wisataId <= 15) {
        
        // Tampilkan konter (cth: "5 / 15")
        if (counterContainer) {
            counterContainer.innerHTML = `${wisataId} / 15`;
        }
        
        // Buat tombol navigasi (Mundur / Lanjut)
        if (navContainer) {
            let buttonHTML = '';
            
            // Logika Tombol Mundur: Hanya tampilkan jika ID > 1
            if (wisataId > 1) {
                let prevId = wisataId - 1; // (cth: 5 - 1 = 4)
                buttonHTML += `<a href="detail.html?id=${prevId}" class="btn btn-outline-light me-2" data-aos="fade-left" data-aos-delay="100">
                                <i class="bi bi-arrow-left-short"></i> Mundur
                               </a>`;
            }
            
            // Logika Tombol Lanjut: Hanya tampilkan jika ID < 15
            if (wisataId < 15) {
                let nextId = wisataId + 1; // (cth: 5 + 1 = 6)
                buttonHTML += `<a href="detail.html?id=${nextId}" class="btn btn-outline-light" data-aos="fade-left" data-aos-delay="200">
                                Lanjut <i class="bi bi-arrow-right-short"></i>
                               </a>`;
            }
            
            // Masukkan tombol-tombol yang sudah dibuat ke dalam 'navContainer'
            navContainer.innerHTML = buttonHTML;
        }

    } else {
        // Sembunyikan konter jika ID di luar rentang (misal 16, 17, 18 dari Carousel)
        if (counterContainer) {
            counterContainer.style.display = 'none';
        }
    }
    
    // ===================================================
    // ===== 2. PENCARIAN & RENDER KONTEN =====
    // ===================================================

    // [PENTING] Mencari data wisata di 'data.js'
    // Menggunakan 'find()' untuk mencari objek di array 'wisataData'
    // yang 'id'-nya sama dengan 'wisataId' dari URL.
    const wisata = wisataData.find(item => item.id === wisataId);
    
    // Mengambil elemen target utama (wadah konten)
    const content = document.getElementById('detail-content');

    // Jika data wisata DITEMUKAN...
    if (wisata) {
        // 1. Set judul tab browser (cth: "Pantai Kelingking - IndoExplore")
        document.title = `${wisata.nama} - IndoExplore`;
        
        // [PENTING] Membuat URL Google Maps
        // Mengubah nama lokasi (cth: "Nusa Penida, Bali") menjadi format URL
        // (cth: "Nusa%20Penida,%20Bali") agar bisa dibaca iframe.
        const mapQuery = encodeURIComponent(wisata.lokasi);
        // Ini adalah URL embed Google Maps
        const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        
        // [PENTING] Template HTML (Template Literal)
        // Ini adalah blok HTML besar yang akan disuntikkan ke halaman.
        // Data dari 'wisata' (cth: wisata.gambar, wisata.nama) dimasukkan ke template.
        const detailHTML = `
            <header class="detail-header" style="background-image: url('${wisata.gambar}')" data-aos="zoom-in">
                <div class="overlay">
                    <h1 data-aos="fade-up" data-aos-delay="100">${wisata.nama}</h1>
                    <p class="location" data-aos="fade-up" data-aos-delay="200">
                        <i class="bi bi-geo-alt-fill"></i> ${wisata.lokasi}
                    </p>
                </div>
            </header>

            <div class="detail-body glass-panel" data-aos="fade-up" data-aos-delay="200">
                <div class="row g-4">
                    <div class="col-lg-8">
                        <h3>Deskripsi</h3>
                        <p>${wisata.deskripsi}</p>
                        
                        <h3 class="mt-4">Galeri Foto</h3>
                        <div class="row g-3">
                            <div class="col-4">
                                <img src="${wisata.gambar}" alt="Foto 1" class="gallery-img">
                            </div>
                            <div class="col-4">
                                <img src="${wisata.gambar2}" alt="Foto 2" class="gallery-img">
                            </div>
                            <div class="col-4">
                                <img src="${wisata.gambar3}" alt="Foto 3" class="gallery-img">
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-lg-4">
                        <h3 class="mt-3 mt-lg-0">Lokasi di Peta</h3>
                        <iframe src="${mapUrl}" class="map-embed" allowfullscreen="" loading="lazy"></iframe>
                        
                        <button class="btn btn-primary w-100 mt-3">
                            <i class="bi bi-ticket-detailed-fill me-2"></i> Pesan Tiket
                        </button>
                        <button class="btn btn-outline-light w-100 mt-2">
                            <i class="bi bi-bookmark-plus-fill me-2"></i> Simpan ke Favorit
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // 3. Suntikkan (Inject) template HTML ke dalam 'detail-content'
        content.innerHTML = detailHTML;

    } else {
        // Jika data wisata TIDAK DITEMUKAN (cth: id=99)
        // Tampilkan pesan error
        content.innerHTML = `
            <div class="glass-panel p-5 text-center">
                <h2><i class="bi bi-exclamation-triangle-fill text-danger"></i> Error</h2>
                <p>Data wisata tidak ditemukan. Silakan kembali ke halaman utama.</p>
            </div>
        `;
    }
});