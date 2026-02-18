document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const toggleLyricsBtn = document.getElementById('toggleLyricsBtn');
const lyricsContainer = document.getElementById('lyricsContainer');

if (toggleLyricsBtn && lyricsContainer) {
    toggleLyricsBtn.addEventListener('click', () => {
        const isHidden = lyricsContainer.classList.contains('lyrics-hidden');
        if (isHidden) {
            lyricsContainer.classList.remove('lyrics-hidden');
            toggleLyricsBtn.textContent = 'Hide Lyrics';
            toggleLyricsBtn.setAttribute('aria-expanded', 'true');
        } else {
            lyricsContainer.classList.add('lyrics-hidden');
            toggleLyricsBtn.textContent = 'Show Lyrics';
            toggleLyricsBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const progressInput = document.getElementById('progressInput');
const progressFill = document.getElementById('progressFill');
const volumeInput = document.getElementById('volumeInput');
const currentTimeDisplay = document.getElementById('currentTime');
const durationDisplay = document.getElementById('duration');

if (!audioPlayer || !playBtn) {
    console.warn('Audio player or play button element not found');
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

playBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.classList.add('playing');
        playBtn.setAttribute('aria-pressed', 'true');
        playBtn.innerHTML = '<span class="play-icon">⏸</span>';
    } else {
        audioPlayer.pause();
        playBtn.classList.remove('playing');
        playBtn.setAttribute('aria-pressed', 'false');
        playBtn.innerHTML = '<span class="play-icon">▶</span>';
    }
});

audioPlayer.addEventListener('timeupdate', () => {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = progress + '%';
        progressInput.value = progress;
        currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
    }
});

audioPlayer.addEventListener('loadedmetadata', () => {
    durationDisplay.textContent = formatTime(audioPlayer.duration);
});

progressInput.addEventListener('input', (e) => {
    const seekTime = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = seekTime;
});

volumeInput.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value / 100;
});

audioPlayer.volume = volumeInput.value / 100;

audioPlayer.setAttribute('aria-pressed', 'false');
    playBtn.addEventListener('ended', () => {
    playBtn.classList.remove('playing');
    playBtn.innerHTML = '<span class="play-icon">▶</span>';
});

const scrollBtn = document.createElement('button');
scrollBtn.classList.add('scroll-btn');
scrollBtn.innerHTML = '↑';
scrollBtn.title = 'Scroll to top';
document.body.appendChild(scrollBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('img, pre, h1, h2').forEach(el => {
    observer.observe(el);
});

document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(0, 212, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'End') {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
    if (event.key === 'Home') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

window.addEventListener('load', () => {
    console.log('Song Lyrics Page Loaded Successfully!');
});