/* [PENTING] Menunggu Seluruh Halaman (DOM) Selesai Dimuat */
// Ini memastikan skrip tidak berjalan sebelum elemen HTML-nya siap.
document.addEventListener("DOMContentLoaded", function () {
  
  // Inisialisasi AOS (Animate On Scroll)
  AOS.init({
    duration: 800, // Durasi animasi 0.8 detik
    once: true,    // Animasi hanya berjalan sekali
  });

  // ===== 1. Pengambilan Elemen Filter & Grid =====
  // Mengambil elemen-elemen dari index.html untuk dimanipulasi
  const grid = document.getElementById("wisata-grid"); // Wadah untuk kartu-kartu wisata
  const searchInput = document.getElementById("search-input"); // Input pencarian
  const locationSelect = document.getElementById("location-select"); // Dropdown lokasi
  const categorySelect = document.getElementById("category-select"); // Dropdown kategori
  const filterButton = document.getElementById("filter-button"); // Tombol "Filter"

  /**
   * ===== 2. Fungsi 'renderGrid' =====
   * Fungsi ini bertanggung jawab untuk mengambil data wisata (dalam format array)
   * dan mengubahnya menjadi kartu-kartu HTML yang ditampilkan di halaman.
   * @param {Array} items - Array data wisata (misal: wisataData atau hasil filter)
   */
  function renderGrid(items) {
    grid.innerHTML = ""; // Kosongkan grid terlebih dahulu
    
    // Cek jika hasil filter kosong
    if (items.length === 0) {
      grid.innerHTML = `
        <div class="col-12">
          <p class="text-white text-center fs-5">
            <i class="bi bi-exclamation-triangle"></i> Maaf, destinasi tidak ditemukan.
          </p>
        </div>
      `;
      return; // Hentikan fungsi
    }

    // Loop data dan buat kartu HTML untuk setiap item
    items.forEach((wisata) => {
      // [PENTING] Link <a> membungkus kartu dan mengarahkan ke detail.html
      // ID unik (?id=${wisata.id}) dikirim sebagai parameter URL
      const cardHTML = `
        <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <a href="detail.html?id=${wisata.id}" class="card-link">
                <div class="place-card h-100">
                    <img src="${wisata.gambar}" class="card-img-top" alt="${wisata.nama}">
                    <div class="card-body">
                        <h5 class="card-title">${wisata.nama}</h5>
                        <p class="card-location">
                            <i class="bi bi-geo-alt-fill"></i> ${wisata.lokasi}
                        </p>
                        <p class="card-text">
                          ${wisata.deskripsi.substring(0, 105)}...
                        </p>
                    </div>
                </div>
            </a>
        </div>
      `;
      // Tambahkan kartu baru ke dalam grid
      grid.innerHTML += cardHTML;
    });
  }

  /**
   * ===== 3. Fungsi 'populateFilters' =====
   * Fungsi ini mengisi opsi (<option>) pada dropdown Lokasi dan Kategori
   * secara dinamis berdasarkan data yang ada di 'wisataData' (dari data.js)
   */
  function populateFilters() {
    
    // 1. Mengambil lokasi unik
    // 'map' membuat array baru hanya berisi lokasi (misal: ["Bali", "Jawa Timur", "Bali"])
    // 'Set' secara otomatis menghapus duplikat (misal: {"Bali", "Jawa Timur"})
    // '...' (spread operator) mengubah Set kembali menjadi array
    const locations = [...new Set(wisataData.map((item) => item.lokasi))];
    locations.sort(); // Urutkan berdasarkan abjad

    // Masukkan setiap lokasi unik sebagai <option> ke dropdown 'locationSelect'
    locations.forEach((location) => {
      const option = document.createElement("option");
      option.value = location;
      option.textContent = location;
      locationSelect.appendChild(option);
    });

    // 2. Mengambil kategori unik (logika yang sama seperti lokasi)
    const categories = [...new Set(wisataData.map((item) => item.kategori))];
    categories.sort();

    // Masukkan setiap kategori unik sebagai <option> ke dropdown 'categorySelect'
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });
  }

  /**
   * ===== 4. Fungsi 'applyFilters' (LOGIKA INTI FILTER) =====
   * Fungsi ini dipanggil setiap kali tombol "Filter" diklik.
   * Ini adalah inti dari fungsionalitas pencarian di web ini.
   */
  function applyFilters() {
    
    // 1. Ambil nilai terbaru dari semua input filter
    const searchTerm = searchInput.value.toLowerCase(); // Ambil teks pencarian (jadikan huruf kecil)
    const selectedLocation = locationSelect.value; // Ambil lokasi yg dipilih (misal: "Bali" atau "")
    const selectedCategory = categorySelect.value; // Ambil kategori yg dipilih (misal: "Alam" atau "")

    // 2. Lakukan filter pada 'wisataData' menggunakan fungsi .filter()
    const filteredData = wisataData.filter((item) => {
      
      // [Logika Filter Teks]
      // Cek apakah teks pencarian (searchTerm) ada di dalam...
      const matchesSearch =
        item.nama.toLowerCase().includes(searchTerm) ||      // ...nama wisata, ATAU
        item.lokasi.toLowerCase().includes(searchTerm) ||     // ...lokasi wisata, ATAU
        item.deskripsi.toLowerCase().includes(searchTerm);  // ...deskripsi wisata

      // [Logika Filter Lokasi]
      // Cek apakah lokasi dipilih.
      // Jika 'selectedLocation' kosong (""), maka 'matchesLocation' akan 'true' (lolos)
      // Jika 'selectedLocation' diisi (misal: "Bali"), maka cek kesamaan.
      const matchesLocation = !selectedLocation || item.lokasi === selectedLocation;

      // [Logika Filter Kategori]
      // Logikanya sama dengan filter lokasi.
      const matchesCategory =
        !selectedCategory || item.kategori === selectedCategory;

      // [PENTING] Hasil Akhir
      // Item HANYA akan lolos jika memenuhi SEMUA (&&) kondisi:
      // lolos teks pencarian, DAN lolos lokasi, DAN lolos kategori.
      return matchesSearch && matchesLocation && matchesCategory;
    });

    // 3. Render ulang grid dengan data yang sudah difilter
    renderGrid(filteredData);
  }

  // ===== 5. INISIALISASI HALAMAN =====
  // Ini adalah 3 hal yang dijalankan saat halaman pertama kali dibuka

  // 1. Tampilkan semua wisata (data utuh dari data.js)
  renderGrid(wisataData);

  // 2. Isi opsi filter di dropdown (Lokasi & Kategori)
  populateFilters();

  // 3. Tambahkan 'event listener' ke tombol filter
  // Saat 'filterButton' di-'click', jalankan fungsi 'applyFilters'
  filterButton.addEventListener("click", applyFilters);

  // ===============================================
  // ===== 6. LOGIKA CHAT AI (Modal/Popup) =====
  // ===============================================

  // Mengambil elemen-elemen dari modal chat AI
  const chatBox = document.getElementById("chat-box");
  const chatInput = document.getElementById("chat-input");
  const sendChatBtn = document.getElementById("send-chat-btn");

  // Menambahkan listener ke tombol "Kirim"
  if (sendChatBtn) {
    sendChatBtn.addEventListener("click", function () {
      handleChat(); // Jalankan fungsi 'handleChat'
    });
  }

  // Menambahkan listener ke input teks (untuk tombol 'Enter')
  if (chatInput) {
    chatInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") { // Jika tombol yg ditekan adalah 'Enter'
        handleChat(); // Jalankan fungsi 'handleChat'
      }
    });
  }

  /**
   * Fungsi 'handleChat'
   * Mengambil pesan pengguna, menampilkannya, dan memanggil respon AI.
   */
  function handleChat() {
    const userMessage = chatInput.value.trim(); // Ambil teks & hapus spasi kosong
    if (userMessage === "") return; // Jangan lakukan apa-apa jika pesan kosong

    // 1. Tampilkan bubble chat pengguna
    appendChatBubble(userMessage, "user");
    chatInput.value = ""; // Kosongkan input setelah dikirim

    // 2. Panggil respon AI (diberi jeda 500ms untuk simulasi 'berpikir')
    setTimeout(() => {
      generateAiResponse(userMessage);
    }, 500);
  }

  /**
   * Fungsi 'appendChatBubble'
   * Membuat elemen <div> baru (bubble chat) dan menambahkannya ke 'chatBox'
   */
  function appendChatBubble(message, sender) {
    const bubble = document.createElement("div");
    bubble.classList.add("chat-bubble", sender); // (sender = "ai" atau "user")
    bubble.textContent = message;
    chatBox.appendChild(bubble);
    // Auto-scroll ke pesan terbaru (paling bawah)
    chatBox.scrollTop = chatBox.scrollHeight;
  }
  
  /**
   * Fungsi 'generateAiResponse' (LOGIKA INTI AI)
   * Ini adalah simulasi AI. Logikanya sangat sederhana, hanya
   * mencari kata kunci (keyword) di dalam pesan pengguna.
   */
  function generateAiResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase(); // Ubah pesan user ke huruf kecil
    let aiResponse =
      "Maaf, saya belum mengerti. Bisakah Anda bertanya tentang rekomendasi wisata, lokasi, atau budaya di Indonesia?";

    // Cek kata kunci "halo" atau "hai"
    if (lowerMessage.includes("halo") || lowerMessage.includes("hai")) {
      aiResponse =
        "Halo juga! Ada yang bisa saya bantu untuk rencana liburan Anda di Indonesia?";
    } 
    // Cek kata kunci "rekomendasi" atau "wisata"
    else if (
      lowerMessage.includes("rekomendasi") ||
      lowerMessage.includes("wisata")
    ) {
      // Cek sub-kata kunci di dalamnya
      if (lowerMessage.includes("pantai")) {
        aiResponse =
          "Tentu! Indonesia punya banyak pantai indah. Saya merekomendasikan Pantai Kelingking di Bali atau Gili Trawangan di NTB. Keduanya sangat populer!";
      } else if (
        lowerMessage.includes("gunung") ||
        lowerMessage.includes("daki")
      ) {
        aiResponse =
          "Untuk pendakian, Gunung Bromo dan Kawah Ijen di Jawa Timur sangat terkenal dengan pemandangannya. Gunung Rinjani di NTB juga jadi favorit para pendaki.";
      } else if (
        lowerMessage.includes("budaya") ||
        lowerMessage.includes("sejarah")
      ) {
        aiResponse =
          "Jika Anda tertarik budaya, Tana Toraja di Sulawesi Selatan sangat unik. Candi Borobudur dan Prambanan di Yogyakarta juga wajib dikunjungi.";
      } else {
        // Jika hanya "rekomendasi" tanpa sub-kata kunci
        aiResponse =
          "Saya bisa merekomendasikan wisata Alam atau Budaya. Anda lebih tertarik yang mana? Coba juga cari 'Raja Ampat' atau 'Ubud' di halaman utama!";
      }
    } 
    // Cek kata kunci "terima kasih"
    else if (
      lowerMessage.includes("terima kasih") ||
      lowerMessage.includes("makasih")
    ) {
      aiResponse = "Sama-sama! Selamat menikmati liburan Anda!";
    }

    // Tampilkan bubble chat AI setelah menemukan respon
    appendChatBubble(aiResponse, "ai");
  }
});