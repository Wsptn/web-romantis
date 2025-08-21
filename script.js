document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('background-music');
    const heartContainer = document.getElementById('heart-container');

    const slides = document.querySelectorAll('.slide');
    const nextBtns = document.querySelectorAll('.next-btn');
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const websiteContainer = document.getElementById('website-container');
    let currentSlide = 0;

    // Fungsi untuk menampilkan slide berikutnya
    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.remove('hidden');
                slide.style.opacity = '1';
                slide.style.transform = 'scale(1)';
            } else {
                slide.classList.add('hidden');
                slide.style.opacity = '0';
                slide.style.transform = 'scale(0.95)';
            }
        });
    };

    // Handler untuk tombol "Next"
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentSlide++;
            showSlide(currentSlide);
            if (currentSlide === 1) {
                music.play().catch(e => console.error("Error playing music:", e));
            }
        });
    });

    // Handler untuk tombol "Iya"
    yesBtn.addEventListener('click', () => {
        showSlide(4);
        startHeartAnimation();
    });

    // Perbaikan: Logika tombol "Tidak" agar tidak keluar frame
    noBtn.addEventListener('mouseover', () => {
        const containerRect = websiteContainer.getBoundingClientRect();
        const noBtnRect = noBtn.getBoundingClientRect();
        const padding = 20;

        // Menghitung batas pergerakan
        const minX = padding;
        const maxX = containerRect.width - noBtnRect.width - padding;
        const minY = padding;
        const maxY = containerRect.height - noBtnRect.height - padding;

        // Posisi baru yang acak dalam batas
        const newX = Math.random() * (maxX - minX) + minX;
        const newY = Math.random() * (maxY - minY) + minY;
        
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;
    });

    // Fungsi untuk membuat animasi hati
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's';
        heart.style.opacity = Math.random();
        
        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    let heartInterval;
    function startHeartAnimation() {
        heartContainer.classList.remove('hidden-hearts');
        heartContainer.classList.add('active-hearts');
        heartInterval = setInterval(createHeart, 300);
    }

    // Tampilkan slide pertama saat halaman dimuat
    showSlide(0);
});