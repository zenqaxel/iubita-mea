// Verificare cod
function checkCode() {
    let code = document.getElementById("code").value;

    if (code === "3012") {

        explodeHearts(); // 💥 BOOM
        const card = document.querySelector(".card");
        card.classList.add("hide");

        setTimeout(() => {
            showWelcomeText();
        }, 500);

    } else {
        let error = document.getElementById("error");
        error.innerText = "Cod greșit 😢";

        let card = document.querySelector(".card");
        card.style.animation = "shake 0.3s";

        setTimeout(() => {
            card.style.animation = "";
        }, 300);
    }
}

// 💥 EXPLOZIE INIMI
function explodeHearts() {
    for (let i = 0; i < 70; i++) {
        let heart = document.createElement("div");
        heart.classList.add("explode-heart");
        heart.innerText = "❤️";

        heart.style.left = "50%";
        heart.style.top = "50%";

        let x = (Math.random() - 0.5) * 900 + "px";
        let y = (Math.random() - 0.5) * 900 + "px";

        heart.style.setProperty("--x", x);
        heart.style.setProperty("--y", y);

        heart.style.fontSize = (15 + Math.random() * 35) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

function showWelcomeText() {
    const welcome = document.getElementById("welcomeText");
    welcome.classList.add("show", "fade");

    setTimeout(() => {
        welcome.classList.remove("show");
    }, 4200);

    setTimeout(() => {
        document.body.style.transition = "1s";
        document.body.style.opacity = "0";
    }, 4300);

    setTimeout(() => {
        window.location.href = "pagina2.html";
    }, 5300);
}

// Enter key
const codeInput = document.getElementById("code");
if (codeInput) {
    codeInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            checkCode();
        }
    });
}

// ❤️ INIMI CARE CAD
for (let i = 0; i < 30; i++) {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDelay = Math.random() * 5 + "s";

    document.body.appendChild(heart);
}

// Pagina 2: deschide sectiunea cand apesi pe chenar
    if (document.body.classList.contains('page2')) {
        const noteTexts = [
        "Sa nu uiti azi cat de frumoasa esti ❤️",
        "Nu uita sa zambesti... imi place cand o faci 😊",
        "Indiferent cat de grea e ziua ta, eu sunt aici pentru tine ❤️",
        "Esti a mea 😎❤️"
        ];
    const galleryMemories = [
        { image: "poze/img 1.jpeg" },
        { image: "poze/img 2.jpeg",},
        { image: "poze/img 3.jpeg",},
        { image: "poze/img  4.jpeg",},
        { image: "poze/img 5.jpeg", },
        { image: "poze/img 6.jpeg",}
    ];
    const playlist = [
        { title: "Ce te-ai face tu", artist: "rares", src: "mp3/rares - Ce te-ai face tu.mp3" },
        { title: "Here With Me", artist: "d4vd", src: "mp3/d4vd - Here With Me [Official Music Video].mp3" },
        { title: "Until I Found You", artist: "Stephen Sanchez", src: "mp3/Stephen Sanchez - Until I Found You (Official Video).mp3" }
    ];

    const buttons = document.querySelectorAll('.top-bar button');
    const sections = document.querySelectorAll('.page2-section');

    function activateSection(targetId) {
        buttons.forEach(button => {
            button.classList.toggle('active', button.dataset.target === targetId);
        });

        sections.forEach(section => {
            section.classList.toggle('active', section.id === targetId);
        });
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            activateSection(button.dataset.target);
        });
    });

    const defaultButton = document.querySelector('.top-bar button[data-target="section-love-letter"]');
    if (defaultButton) {
        activateSection(defaultButton.dataset.target);
    }

    noteTexts.forEach((text, index) => {
        const noteItem = document.getElementById(`note-${index + 1}`);
        if (noteItem) {
            noteItem.textContent = text;
            noteItem.addEventListener('click', () => {
                noteItem.classList.remove('is-wiggling');
                void noteItem.offsetWidth;
                noteItem.classList.add('is-wiggling');
            });

            noteItem.addEventListener('animationend', () => {
                noteItem.classList.remove('is-wiggling');
            });
        }
    });

    galleryMemories.forEach((memory, index) => {
        const photo = document.getElementById(`gallery-photo-${index + 1}`);
        const caption = document.getElementById(`gallery-caption-${index + 1}`);

        if (photo) {
            photo.src = memory.image;
        }

        if (caption) {
            caption.textContent = memory.caption;
        }
    });

    const loveSong = document.getElementById('loveSong');
    const musicToggle = document.getElementById('musicToggle');
    const musicStatus = document.getElementById('musicStatus');
    const musicTracks = document.querySelectorAll('.music-track');

    function setTrackSource(trackIndex) {
        if (!loveSong || !playlist[trackIndex]) {
            return;
        }

        const selectedSong = playlist[trackIndex];
        if (loveSong.getAttribute('src') !== selectedSong.src) {
            loveSong.src = selectedSong.src;
            loveSong.load();
        }
    }

    function setActiveTrack(trackIndex) {
        musicTracks.forEach(track => {
            track.classList.toggle('active', Number(track.dataset.track) === trackIndex);
        });

        if (musicStatus && playlist[trackIndex]) {
            musicStatus.textContent = `Selected: ${playlist[trackIndex].title} - ${playlist[trackIndex].artist}`;
        }
    }

    if (loveSong && musicToggle) {
        let currentTrackIndex = 0;

        musicTracks.forEach(track => {
            track.addEventListener('click', () => {
                const wasPlaying = !loveSong.paused;
                currentTrackIndex = Number(track.dataset.track);
                setTrackSource(currentTrackIndex);
                setActiveTrack(currentTrackIndex);

                if (wasPlaying) {
                    loveSong.play().then(() => {
                        musicToggle.classList.add('playing');
                        if (musicStatus && playlist[currentTrackIndex]) {
                            musicStatus.textContent = `Now playing: ${playlist[currentTrackIndex].title} - ${playlist[currentTrackIndex].artist}`;
                        }
                    }).catch(() => {
                        if (musicStatus) {
                            musicStatus.textContent = `Nu am gasit fisierul ${playlist[currentTrackIndex].src}`;
                        }
                    });
                }
            });
        });

        musicToggle.addEventListener('click', async () => {
            if (loveSong.paused) {
                try {
                    setTrackSource(currentTrackIndex);
                    await loveSong.play();
                    musicToggle.classList.add('playing');
                    if (musicStatus && playlist[currentTrackIndex]) {
                        musicStatus.textContent = `Now playing: ${playlist[currentTrackIndex].title} - ${playlist[currentTrackIndex].artist}`;
                    }
                } catch (error) {
                    if (musicStatus) {
                        musicStatus.textContent = `Nu am gasit fisierul ${playlist[currentTrackIndex].src}`;
                    }
                }
            } else {
                loveSong.pause();
                musicToggle.classList.remove('playing');
                if (musicStatus && playlist[currentTrackIndex]) {
                    musicStatus.textContent = `Paused: ${playlist[currentTrackIndex].title} - ${playlist[currentTrackIndex].artist}`;
                }
            }
        });

        loveSong.addEventListener('ended', () => {
            musicToggle.classList.remove('playing');
            if (musicStatus) {
                musicStatus.textContent = 'Our playlist awaits.';
            }
        });

        setTrackSource(currentTrackIndex);
        setActiveTrack(currentTrackIndex);
    }

    const letterWrap = document.getElementById('letterWrap');
    if (letterWrap) {
        const letterHint = letterWrap.querySelector('.letter-hint');
        letterWrap.addEventListener('click', () => {
            const isOpen = letterWrap.classList.toggle('open');
            if (letterHint) {
                letterHint.innerHTML = '<span class="hint-icon">👇</span>' + (isOpen ? ' Click to close' : ' Click to open');
            }
        });
    }
}
