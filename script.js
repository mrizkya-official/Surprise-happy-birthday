let particleInterval;
let particleVideoInterval;
let particleEnvelopeInterval;

// Fungsi transisi antar slide
function showSlide(slideId) {
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active-slide');
    });
    document.getElementById(slideId).classList.add('active-slide');
}

// Fungsi saat tombol awal ditekan
function startSurprise() {
    showSlide('slide2');
    createParticles('particles-container'); // Efek balon & love terbang di slide kejutan
    
    // Berpindah otomatis ke slide video setelah 4.5 detik
    setTimeout(() => {
        showSlide('slide3');
        
        const videoElement = document.getElementById('kado-video');
        videoElement.muted = false; // Mengaktifkan suara video
        videoElement.play().catch(e => console.log("Video play error:", e));

        // Memunculkan animasi partikel / balon love berterbangan selama video diputar
        particleVideoInterval = setInterval(() => createParticles('video-slide'), 1500);

        // Waktu transisi video diset selama 13 detik
        const durasiVideoMs = 13000; 
        
        setTimeout(() => {
            // Hentikan taburan animasi di video saat slide foto dimulai
            if (particleVideoInterval) clearInterval(particleVideoInterval);
            startSlideshow(); // Pindah ke foto & nyalakan musik
        }, durasiVideoMs); 

    }, 4500);
}

// Membuat Efek Balon, Love, dan Confetti bermunculan
function createParticles(context) {
    let container;
    
    if (context === 'particles-container') {
        container = document.getElementById('particles-container');
    } else if (context === 'video-slide') {
        container = document.querySelector('.slide-3 .particles-container-video');
    } else if (context === 'envelope-slide') {
        container = document.querySelector('.slide-envelope .particles-container-envelope');
    } else {
        const activeSlide = document.querySelector('.slide.active-slide');
        container = activeSlide ? activeSlide.querySelector('.particles-container-slide') : null;
    }

    if (!container) return;

    const particleEmojis = ['🎈', '❤️', '✨', '💖', '🥂', '🌹', '💛'];
    
    // Buat sebanyak 15 partikel setiap kali dipanggil
    for (let i = 0; i < 15; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        p.innerText = particleEmojis[Math.floor(Math.random() * particleEmojis.length)];
        
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 3) + 's';
        p.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        
        container.appendChild(p);
        
        setTimeout(() => {
            p.remove();
        }, 5000);
    }
}

// Fungsi Slideshow Foto & Kata-kata (Slide 4 s/d 11)
function startSlideshow() {
    // Nyalakan musik otomatis saat foto mulai
    const music = document.getElementById('romantic-music');
    music.volume = 0.6;
    music.play().catch(e => console.log("Music play error:", e));

    // Memulai animasi partikel berulang kali selama slideshow foto
    particleInterval = setInterval(() => createParticles('slide-showcase'), 2500);

    const slides = [
        { id: 'slide4', duration: 7000 },
        { id: 'slide5', duration: 8000 },
        { id: 'slide6', duration: 7000 },
        { id: 'slide7', duration: 6000 },
        { id: 'slide8', duration: 5000 },
        { id: 'slide9', duration: 8000 },
        { id: 'slide10', duration: 6000 },
        { id: 'slide11', duration: 9000 }
    ];

    let totalDelay = 0;

    slides.forEach((slide) => {
        setTimeout(() => {
            showSlide(slide.id);
        }, totalDelay);
        
        totalDelay += slide.duration;
    });

    // Setelah slide foto terakhir, lanjut ke Slide Amplop (Slide 12)
    setTimeout(() => {
        if (particleInterval) clearInterval(particleInterval);
        
        showSlide('slide12');
        
        // Memunculkan partikel/balon pada slide amplop
        particleEnvelopeInterval = setInterval(() => createParticles('envelope-slide'), 2000);
        
        // Menghentikan animasi partikel amplop setelah 15 detik agar tidak membebani browser
        setTimeout(() => {
            if (particleEnvelopeInterval) clearInterval(particleEnvelopeInterval);
        }, 15000);

    }, totalDelay);
}