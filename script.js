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

// --- 5. DATABASE CERITA (30 FOTO) ---
const photoCaptions = {
    'IMG_3065.JPG': 'cancinyaaaa taugaa disinii pertama liat sayang pakai pasminaa kiw aw mbg bini GUEHHHHHH',
    'IMG_3163.jpg': 'aa bun aa bun aa bungaaaaa kee 3 sayangkuuuuuuuuu himawariiinya tayang tayang canticccc',
    'IMG_3204.jpg': 'salah moto ini mah tapi masuk ajaa karena cakep bangett aw',
    'IMG_3304.JPG': 'ini momen mam eskrim 77, enakkk banget udaranya juga ademm mam nya ecimm',
    'IMG_3306.JPG': 'CHESEE KUNING KUNGING KEJUUUU',
    'IMG_3422.JPG': 'abunn pov',
    'IMG_3495.JPG': 'flowee pov',
    'IMG_3703.JPG': 'si cantik mau tiyum abunn muavhh',
    'IMG_4241.JPG': 'nih makan duluu sayangkuuu',
    'IMG_4247.JPG': 'gamauuu aku dah punyaa sendiriiiii',
    'IMG_4256.JPG': 'yasudah mamam beduaaa ajaahhhhh',
    'IMG_5169.JPG': 'flowee lahirin chocho didampingi sang abun',
    'foto1.jpg': 'momen gantengnya author lagi pegang mic wkwkw, grogi dikit gapapa yang penting keren ehe.',
    'foto2.jpg': 'anggun bangettt sih sayang pakai kebaya pink gini, cantiknya bikin pangling asliii lopp.',
    'foto3.jpg': 'senyum manis sayang di hari spesial, selalu bikin adem hati yang liat mweheh.',
    'foto4.jpg': 'foto bareng lagi nii, kompak bangettt sih kita berdua eheee.',
    'foto5.jpg': 'jalan pagi yang sejuk dan langit cerah, tapi tetep yang paling bikin adem ya ngeliatin sayang wkwk.',
    'foto6.jpg': 'tuhhh liat bunga di belakang aja malu lihat sayang lhooooo, canciii kebangetennn.',
    'foto7.jpg': 'cahaya pagi kena wajah cantiknya sayang, bersinar bangettt lope uuu.',
    'foto8.jpg': 'pose santai tapi tetep kece maksimal nih cayanggg ehe.',
    'foto9.jpg': 'senyum tipis aja udah bikin salting, gimana senyum lebar cobaaa wkwkw.',
    'foto10.jpg': 'momen seru yang selalu pengen diulang lagi bareng sayang.',
    'foto14.jpg': 'canci bangettt asli dah, potret favorit yang selalu bikin senyum sendiri.',
    'foto15.jpg': 'salah satu hari paling hangat dan penuh tawa bareng sayang.',
    'foto16.jpg': 'lucunaaaa cewe siapa sihh ini gemes bangettt huhuu.',
    'foto17.jpg': 'setiap detik bareng sayang selalu jadi kenangan yang paling berharga.',
    'foto18.jpg': 'jalan-jalan santai menikmati hari bareng orang tersayang ehe.',
    'foto19.jpg': 'ekspresi ceria yang selalu bikin hari jadi lebih cerah.',
    'foto20.jpg': 'momen sederhana yang justru paling nempel di hati lopp.',
    'foto21.jpg': 'dan yang ini selalu bikin aku bersyukur bisa terus bareng sayang sampai sekarang.'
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
