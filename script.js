// --- 1. SETUP AWAL (SCROLL & ANIMASI) ---
if (history.scrollRestoration) { history.scrollRestoration = 'manual'; }
window.scrollTo(0, 0);
window.onload = function() { window.scrollTo(0, 0); };
AOS.init({ duration: 1000, once: false });

// --- 2. VARIABEL ELEMENT ---
const music = document.getElementById('bg-music');
const videoModal = document.getElementById('video-modal');
const videoPlayer = document.getElementById('myVideo');
const photoStoryModal = document.getElementById('photo-story-modal');
const storyImgPlaceholder = document.getElementById('story-img-placeholder');
const storyDescPlaceholder = document.getElementById('story-desc-placeholder');
const passInput = document.getElementById('pass-input');

// --- 3. LOGIKA PASSWORD ---
function checkPassword() {
    const input = passInput.value.trim();
    // Password default: abun sayang flowee
    if (input.toLowerCase() === "abun sayang flowee") {
        document.getElementById('password-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('password-screen').style.display = 'none';
            document.getElementById('letter-screen').style.display = 'flex';
        }, 800);
    } else {
        alert("Password salah :p");
    }
}

passInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        checkPassword();
    }
});

// --- 4. LOGIKA SURAT & NAVIGASI ---
function closeLetter() {
    if (music) {
        music.volume = 0.5;
        music.play().catch(e => {
            console.log("Musik belum tersedia atau diblokir browser:", e);
        });
    }

    document.getElementById('letter-screen').style.opacity = '0';

    setTimeout(() => {
        document.getElementById('letter-screen').style.display = 'none';

        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.style.display = 'block';
        }

        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 1000);
}

// --- 5. LOGIKA VIDEO PLAYER (LOCAL FILE) ---
function playVideo() {
    videoModal.style.display = 'flex';
    videoPlayer.play().catch(() => {});
    if (music) {
        music.pause();
    }
}

function closeVideo() {
    videoModal.style.display = 'none';
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    if (music) {
        music.play().catch(() => {});
    }
}

// --- 6. DATABASE CERITA (30 FOTO) ---
const photoCaptions = {
    'IMG_3065.JPG': 'gatau pokoknya ini cantikkk kebangetennn eheee, baju kuning love-love nya lucu bangett sihh cayanggg lopp.',
    'IMG_3163.jpg': 'idi idiiiiii awww lucunaaaaaaa cewe ciapaciiii, bunganya aja kalah manis liat sayanggg ehe.',
    'IMG_3204.jpg': 'cape yaa sayanggg bobo dulu di meja wkwkw, masi aja imuttt bangettt asli dah huhuu.',
    'IMG_3304.JPG': 'cieee yang seneng bangettt dapet es krim sama roti pink, mukanya gemes poll pengen nyubit pipinya mweheh.',
    'IMG_3306.JPG': 'peace duluuu wkwkw, ini kita kompak bangett asliii, btw es krimnya enak kannn ayoww kapan lagiii.',
    'IMG_3422.JPG': 'nah kalau yang ini mah canciii nya kelewat batas luvvv, baju putih pink gini bikin aku meleleh liatnyaaa aghhh lope uuu.',
    'IMG_3495.JPG': 'ala alaaa ini mah sang author(abimanyu) lagi salting berat duduk di depan bidadari wkwkwk.',
    'IMG_3703.JPG': 'bu guru cantikk lagi PPL-KKN nih bosss, semangat terusss yaa sayanggg aku bangga banget sama sayang.',
    'IMG_4241.JPG': 'muka lapar siap menghabiskan ayam bakar wkwkw, btw makasii yaa udah nemenin mam terosss luvv.',
    'IMG_4247.JPG': 'tuhhh liat sambelnya aja bentuk love, senyumnya sayang langsung berbinar gituuu lucunaaaa.',
    'IMG_4256.JPG': 'look at our eyes wkwkw, senyum sipit andalan kita berdua, bahagia bangettt asliii kalau udah sama sayang.',
    'IMG_5169.JPG': 'ini kita paling rusuh tapi paling gemes wkwkwk, boneka husky nya aja ikutan senyum liat kitaaa, lopuuuu sayanggg.',
    'foto1.jpg': 'Cerita untuk foto 1 — tulis kenangan di balik foto ini.',
    'foto2.jpg': 'Cerita untuk foto 2 — tulis kenangan di balik foto ini.',
    'foto3.jpg': 'Cerita untuk foto 3 — tulis kenangan di balik foto ini.',
    'foto4.jpg': 'Cerita untuk foto 4 — tulis kenangan di balik foto ini.',
    'foto5.jpg': 'Cerita untuk foto 5 — tulis kenangan di balik foto ini.',
    'foto6.jpg': 'Cerita untuk foto 6 — tulis kenangan di balik foto ini.',
    'foto7.jpg': 'Cerita untuk foto 7 — tulis kenangan di balik foto ini.',
    'foto8.jpg': 'Cerita untuk foto 8 — tulis kenangan di balik foto ini.',
    'foto9.jpg': 'Cerita untuk foto 9 — tulis kenangan di balik foto ini.',
    'foto10.jpg': 'Cerita untuk foto 10 — tulis kenangan di balik foto ini.',
    'foto11.jpg': 'Cerita untuk foto 11 — tulis kenangan di balik foto ini.',
    'foto12.jpg': 'Cerita untuk foto 12 — tulis kenangan di balik foto ini.',
    'foto13.jpg': 'Cerita untuk foto 13 — tulis kenangan di balik foto ini.',
    'foto14.jpg': 'Cerita untuk foto 14 — tulis kenangan di balik foto ini.',
    'foto15.jpg': 'Cerita untuk foto 15 — tulis kenangan di balik foto ini.',
    'foto16.jpg': 'Cerita untuk foto 16 — tulis kenangan di balik foto ini.',
    'foto17.jpg': 'Cerita untuk foto 17 — tulis kenangan di balik foto ini.',
    'foto18.jpg': 'Cerita untuk foto 18 — tulis kenangan di balik foto ini.',
    'foto19.jpg': 'Cerita untuk foto 19 — tulis kenangan di balik foto ini.',
    'foto20.jpg': 'Cerita untuk foto 20 — tulis kenangan di balik foto ini.',
    'foto21.jpg': 'Cerita untuk foto 21 — tulis kenangan di balik foto ini.',
    'foto22.jpg': 'Cerita untuk foto 22 — tulis kenangan di balik foto ini.',
    'foto23.jpg': 'Cerita untuk foto 23 — tulis kenangan di balik foto ini.',
    'foto24.jpg': 'Cerita untuk foto 24 — tulis kenangan di balik foto ini.',
    'foto25.jpg': 'Cerita untuk foto 25 — tulis kenangan di balik foto ini.',
    'foto26.jpg': 'Cerita untuk foto 26 — tulis kenangan di balik foto ini.',
    'foto27.jpg': 'Cerita untuk foto 27 — tulis kenangan di balik foto ini.',
    'foto28.jpg': 'Cerita untuk foto 28 — tulis kenangan di balik foto ini.',
    'foto29.jpg': 'Cerita untuk foto 29 — tulis kenangan di balik foto ini.',
    'foto30.jpg': 'Cerita untuk foto 30 — tulis kenangan di balik foto ini.',
};

// --- 7. EVENT LISTENER FOTO ---
document.querySelectorAll('.clickable-photo').forEach(item => {
    item.addEventListener('click', function() {
        const imgElement = this.querySelector('img');
        const imgSrc = imgElement.getAttribute('src');
        const filename = imgSrc.split('/').pop();

        const caption = photoCaptions[filename] || "Kenangan indah yang tak terlupakan, tersimpan rapi di sini.";

        storyImgPlaceholder.src = imgSrc;
        storyDescPlaceholder.innerText = caption;
        photoStoryModal.style.display = 'flex';
    });
});

function closePhotoStory(event) {
    if (event.target === photoStoryModal) {
        photoStoryModal.style.display = 'none';
    }
}

function forceClosePhotoStory() {
    photoStoryModal.style.display = 'none';
}
