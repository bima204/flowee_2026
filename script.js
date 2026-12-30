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
    'IMG_3065.JPG': 'sweater kuning motif love ungu dipadu rok denim gini lucuuuu bangettt cayanggg, ditambah hamparan rumput hijau dan pohon rindang yang adem bikin suasananya tenang banget eheee lopp.',
    'IMG_3163.jpg': 'baju garis-garis cokelat manis sama kerudung krem, duduk manis sambil mandangin buket bunga matahari—suasananya hangat bangettt, kalah cerah bunga mataharinya sama senyum sayang mweheh.',
    'IMG_3204.jpg': 'ala-ala bobo manja di atas meja sebelah buket bunga wkwkw, baju garis cokelat lengan kremnya bikin kelihatan makin gemes dan cozy banget suasananya ehe.',
    'IMG_3304.JPG': 'sweater kuning love-nya masih jadi favorittt! duduk santai di bawah langit cerah sambil makan es krim sama roti bakar pink, suasananya manis banget kayak senyumnya sayang.',
    'IMG_3306.JPG': 'peace duluuu wkwkw! lihat deh kompaknya kita, pakai baju senada warna krem-kuning di suasana sore yang cerah, bahagia bangettt rasanya kalau lagi jajan bareng sayang.',
    'IMG_3422.JPG': 'kemeja putih ruffle dengan saku hati pink ditambah kerudung pastel pink ini cantiknya kebangetan asliii! duduk di kafe berlampu kuning hangat gini suasananya berasa estetik bangettt lopp.',
    'IMG_3495.JPG': 'gantian sang author nih pakai kemeja rame warna-warni di kafe estetik yang sama wkwkw, lagi salting berat gegara duduk di depan bidadari berbaju putih pink eheee.',
    'IMG_3703.JPG': 'kerudung pink lembut pas masa-masa PPL-KKN nihhh! di tengah suasana sibuk dan capeknya ngajar, tetep aja cantiknya sayang nggak luntur sama sekali, bangga banget akuuu.',
    'IMG_4241.JPG': 'jaket hitam garis putih siap menyantap ayam bakar wkwkw! suasana warung makan yang sederhana tapi selalu jadi tempat paling seru buat ngisi tenaga bareng sayang.',
    'IMG_4247.JPG': 'liat deh ekspresi berbinar sayang ngeliat ayam bakar dan sambel berbentuk love, pakai sweater kuning love gini suasana makan barengnya jadi makin hangat dan lucu bangettt.',
    'IMG_4256.JPG': 'wkwkwkw senyum sipit andalan kita berdua sambil pamer ayam bakar! baju jaket hitam ketemu sweater kuning krem, suasana makan malemnya penuh tawa banget asliii.',
    'IMG_5169.JPG': 'pose paling rusuh tapi paling gemes bareng boneka husky kecil berlonceng emas! suasana santai penuh tawa gini yang selalu bikin kangen tiap hari mweheh, love you sayang.',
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
