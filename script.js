// ==========================================
// ANA SAYFA SLIDER YÖNETİMİ
// ==========================================
const slides = document.querySelectorAll(".slide");
let currentSlideIndex = 0;

/**
 * Belirtilen indeksteki slaytı aktif yapar.
 * @param {number} index - Gösterilecek slayt sırası
 */
function showSlide(index) {
    if (slides.length === 0) {
        return;
    }

    slides.forEach((slide, idx) => {
        slide.classList.toggle("active", idx === index);
    });
}

/**
 * Bir sonraki slayta geçiş yapar.
 */
function nextSlide() {
    if (slides.length === 0) {
        return;
    }

    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    showSlide(currentSlideIndex);
}

if (slides.length > 0) {
    showSlide(currentSlideIndex);
    setInterval(nextSlide, 3000);
}

// ==========================================
// MİMARİ HİZMET VERİLERİ (DİZİ VE NESNE YAPISI)
// ==========================================
const mimariHizmetler = [
    {
        id: "mutfak",
        baslik: "Özel Mutfak Üniteleri",
        kategori: "Mutfak",
        ozellik: "Lake, country ve minimalist tasarımlar"
    },
    {
        id: "genel",
        baslik: "Kurumsal ve Özel Üretim",
        kategori: "Genel",
        ozellik: "Ticari alan, duvar ve özel dolap çözümleri"
    },
    {
        id: "ic-mekan",
        baslik: "İç Mekan ve TV Üniteleri",
        kategori: "İç Mekan",
        ozellik: "Salon, yatak odası ve yaşam alanı kurguları"
    }
];

/**
 * Hizmet dizisini konsolda özetler.
 * @param {Array<Object>} liste - Hizmet nesneleri dizisi
 */
function hizmetOzetiYazdir(liste) {
    for (let i = 0; i < liste.length; i++) {
        const item = liste[i];
        console.log(`${i + 1}. ${item.baslik} (${item.kategori}) - ${item.ozellik}`);
    }
}

hizmetOzetiYazdir(mimariHizmetler);