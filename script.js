// MENU NAVIGASI HP
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

// TUTUP MENU SETELAH DIKLIK
document.querySelectorAll("#navMenu a").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// TOMBOL KEMBALI KE ATAS
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backTop.style.display = "block";
    } else {
        backTop.style.display = "none";
    }
});

backTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ANIMASI SAAT SCROLL
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".person-card, .program-card, .vision-card, .profil-content, .agenda-box"
).forEach(function(element) {
    observer.observe(element);
});

// GALERI FOTO
document.querySelectorAll(".gallery-grid img").forEach(function(img) {
    img.addEventListener("click", function() {
        const popup = document.createElement("div");

        popup.style.cssText = `
            position:fixed;
            inset:0;
            background:rgba(0,0,0,.9);
            display:flex;
            justify-content:center;
            align-items:center;
            z-index:9999;
            cursor:pointer;
            padding:20px;
        `;

        const bigImage = document.createElement("img");
        bigImage.src = img.src;

        bigImage.style.cssText = `
            max-width:90%;
            max-height:85%;
            border-radius:12px;
            object-fit:contain;
        `;

        popup.appendChild(bigImage);
        document.body.appendChild(popup);

        popup.addEventListener("click", function() {
            popup.remove();
        });
    });
});

// FORM WHATSAPP
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !subject || !message) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    // GANTI DENGAN NOMOR WHATSAPP RESMI KARANG TARUNA
    const nomorWA = "6281234567890";

    const text = `Halo Karang Taruna RW 013!

Nama: ${name}
Subjek: ${subject}
Pesan: ${message}`;

    const url = "https://wa.me/" + nomorWA +
        "?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
});

// PESAN SELAMAT DATANG DI CONSOLE
console.log("Website Karang Taruna RW 013 berhasil dijalankan!");

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nomorWA = "6285893105257";

    // Mengambil isi formulir
    const nama = document.getElementById("contactName").value;
    const subjek = document.getElementById("contactSubject").value;
    const pesan = document.getElementById("contactMessage").value;

    // Membuat pesan WhatsApp
    const isiPesan =
        "Halo Karang Taruna RW 013!%0A%0A" +
        "Nama: " + nama + "%0A" +
        "Subjek: " + subjek + "%0A" +
        "Pesan: " + pesan;

    // Membuka WhatsApp
    const linkWA = "https://wa.me/" + nomorWA +
                   "?text=" + encodeURIComponent(
                       "Halo Karang Taruna RW 013!\n\n" +
                       "Nama: " + nama + "\n" +
                       "Subjek: " + subjek + "\n" +
                       "Pesan: " + pesan
                   );

    window.open(linkWA, "_blank");
});