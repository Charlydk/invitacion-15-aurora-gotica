document.addEventListener('DOMContentLoaded', () => {
    const music        = document.getElementById('music');
    const splash       = document.getElementById('splash');
    const splashPlayBtn = document.getElementById('splashPlayBtn');
    const splashNoBtn   = document.getElementById('splashNoBtn');
    const toggleBtn    = document.getElementById('musicToggleButton');
    let isPlaying = false;

    function updateToggleBtn() {
        toggleBtn.innerHTML = isPlaying
            ? '<i class="fas fa-pause"></i>'
            : '<i class="fas fa-music"></i>';
        toggleBtn.classList.toggle('playing', isPlaying);
        toggleBtn.classList.add('active');
    }

    function enterExperience() {
        splash.classList.add('fade-out');
        setTimeout(() => { splash.style.display = 'none'; }, 1300);
        document.body.style.overflow = 'auto';
        document.body.classList.add('experience-active');
        window.dispatchEvent(new Event('experienceStart'));
        document.dispatchEvent(new Event('experienceStart'));
        updateToggleBtn();
    }

    document.body.style.overflow = 'hidden';

    splashPlayBtn.addEventListener('click', () => {
        music.play()
            .then(() => { isPlaying = true; })
            .catch(() => {
                alert('Tu navegador bloqueó la música. Usá el botón flotante para activarla.');
            })
            .finally(() => { enterExperience(); });
    });

    splashNoBtn.addEventListener('click', () => {
        enterExperience();
    });

    toggleBtn.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            isPlaying = false;
        } else {
            music.play()
                .then(() => { isPlaying = true; })
                .catch(() => { isPlaying = false; });
        }
        updateToggleBtn();
    });

    music.addEventListener('play',  () => { isPlaying = true;  updateToggleBtn(); });
    music.addEventListener('pause', () => { isPlaying = false; updateToggleBtn(); });

    toggleBtn.classList.remove('active');
});
