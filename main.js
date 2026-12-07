// =========================================================
// 0. KIỂM SOÁT THANH CUỘN DỌC & TRẠNG THÁI SPLASH SCREEN
// =========================================================
const splash = document.getElementById('splash-screen');
const navbar = document.getElementById('main-navbar');

if (window.location.hash === '#projects' || sessionStorage.getItem('splashSeen') === 'true') {
    if (splash) splash.style.display = 'none';
    document.body.classList.remove('lock-scroll');
    if (navbar && window.scrollY > 100) navbar.classList.add('nav-hidden');

    // Đặt đúng trong khối if để mở sáng màn hình ngay khi bấm BACK về #projects
    requestAnimationFrame(() => {
        document.documentElement.classList.add('ready');
    });
} else {
    // Vào trang chủ lần đầu: đưa về đỉnh trang & khóa thanh cuộn dọc cho tới khi nổ chữ
    window.scrollTo(0, 0);
    document.body.classList.add('lock-scroll');
}



// =========================================================
// 1. HIỆU ỨNG NỔ CHỮ THE BIG BANG (CHỈ CHẠY KHI VÀO TRANG CHỦ LẦN ĐẦU)
// =========================================================
const wordBox = document.getElementById('bigbang-words');
const letters = document.querySelectorAll('.letter');
const tapLabel = document.querySelector('.tap-label');

const explosionVectors = [
    { x: -260, y: 80,  scale: 2.2, rotate: -25 },
    { x: -140, y: -70, scale: 0.7, rotate: 15  },
    { x: -120, y: 140, scale: 1.1, rotate: -18 },
    { x: -40,  y: -160,scale: 2.4, rotate: 20  },
    { x: 10,   y: 120, scale: 0.6, rotate: 35  },
    { x: 140,  y: -90, scale: 0.8, rotate: -30 },
    { x: 120,  y: 160, scale: 2.3, rotate: 28  },
    { x: 240,  y: 40,  scale: 1.0, rotate: -15 },
    { x: 320,  y: -130,scale: 0.7, rotate: 40  },
    { x: 280,  y: 110, scale: 1.3, rotate: -25 }
];

let isExploded = false;

function triggerBigBang() {
    if (isExploded) return;
    isExploded = true;
    sessionStorage.setItem('splashSeen', 'true'); // Ghi nhớ đã nổ chữ xong

    if (tapLabel) tapLabel.style.opacity = '0';

    letters.forEach((letter, index) => {
        const v = explosionVectors[index];
        letter.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.scale}) rotate(${v.rotate}deg)`;
        letter.style.opacity = '0';
    });

    setTimeout(() => {
        if (splash) splash.classList.add('fade-out');
        document.body.classList.remove('lock-scroll'); // Mở lại thanh cuộn dọc sau khi nổ xong 
    }, 650);
}

if (wordBox && splash) {
    wordBox.addEventListener('mouseenter', triggerBigBang);
    splash.addEventListener('click', triggerBigBang);
}

// =========================================================
// 2. THANH NAVBAR TỰ ẨN/HIỆN THÔNG MINH
// =========================================================
let navTimer;

document.addEventListener('mousemove', (e) => {
    if (!navbar) return;
    if (e.clientY <= 80) {
        navbar.classList.remove('nav-hidden');
        clearTimeout(navTimer);
    } else if (window.scrollY > 100) {
        clearTimeout(navTimer);
        navTimer = setTimeout(() => {
            navbar.classList.add('nav-hidden');
        }, 600);
    }
});

window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY <= 100) {
        navbar.classList.remove('nav-hidden');
        clearTimeout(navTimer);
    } else {
        clearTimeout(navTimer);
        navTimer = setTimeout(() => {
            navbar.classList.add('nav-hidden');
        }, 1200);
    }
});

// =========================================================
// 3. BỘ LỌC DỰ ÁN ĐA CHIỀU & ARCHIVES (SELECTED ARCHIVES)
// =========================================================
const catButtons = document.querySelectorAll('.filter-pill');
const dimButtons = document.querySelectorAll('.dim-pill');
const projectItems = document.querySelectorAll('.project-item');
const btnViewAll = document.getElementById('btn-view-all');
const hiddenArchiveItems = document.querySelectorAll('.archive-hidden-item');

let currentCat = 'all';
let currentDim = 'all';
let isExpanded = false;

function renderPortfolioGrid() {
    const isFiltering = (currentCat !== 'all' || currentDim !== 'all');

    projectItems.forEach(item => {
        const rawCat = (item.getAttribute('data-category') || item.getAttribute('data-cat') || '').toLowerCase();
        const catList = rawCat.split(/\s+/);
        const itemDim = (item.getAttribute('data-dim') || '').toLowerCase().trim();
        const isArchive = item.classList.contains('archive-hidden-item');

        const matchCat = (currentCat === 'all') || catList.includes(currentCat) || rawCat.includes(currentCat);
        const matchDim = (currentDim === 'all') || (itemDim === currentDim);

        // Xóa inline display cũ nếu có
        item.style.display = '';

        if (isFiltering) {
            // Khi đang chọn lọc: quét toàn bộ 9 dự án (tự mở cả dự án trong Archives)
            item.classList.toggle('d-none', !(matchCat && matchDim));
        } else {
            // Khi để ALL + ALL: trả về đúng trạng thái đóng/mở của nút Archives
            item.classList.toggle('d-none', isArchive && !isExpanded);
        }
    });

    if (btnViewAll) {
        btnViewAll.style.display = isFiltering ? 'none' : 'inline-block';
        btnViewAll.textContent = isExpanded
            ? `[ − HIDE ARCHIVES (${hiddenArchiveItems.length}) ]`
            : `[ + VIEW ALL ARCHIVES (${hiddenArchiveItems.length}) ]`;
    }
}

catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        catButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = (btn.getAttribute('data-filter') || 'all').toLowerCase().trim();
        renderPortfolioGrid();
    });
});

dimButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        dimButtons.forEach(b => b.classList.remove('active-all', 'active'));
        currentDim = (btn.getAttribute('data-dim') || 'all').toLowerCase().trim();

        if (currentDim === 'all') {
            btn.classList.add('active-all');
        } else {
            btn.classList.add('active');
        }
        renderPortfolioGrid();
    });
});

if (btnViewAll && hiddenArchiveItems.length > 0) {
    btnViewAll.addEventListener('click', () => {
        isExpanded = !isExpanded;
        renderPortfolioGrid();
    });
}

// Khởi tạo hiển thị chuẩn ngay khi mở trang
renderPortfolioGrid();

// =========================================================
// 4. ĐIỀU KHIỂN SOUNDBOARD & VIDEO (DỰ ÁN 05 - CARTOON SFX)
// =========================================================
const sfxVideo = document.getElementById('sfx-video');
const sfxLabel = document.getElementById('sfx-video-label');
const btnShowreel = document.getElementById('btn-mode-showreel');
const btnBefore = document.getElementById('btn-mode-before');
const btnFullSfx = document.getElementById('btn-fullscreen-sfx');
const sfxPads = document.querySelectorAll('.sfx-pad');
const sfxStatus = document.getElementById('sfx-status');

if (btnShowreel && btnBefore && sfxVideo) {
    btnShowreel.addEventListener('click', () => {
        btnShowreel.classList.add('active');
        btnBefore.classList.remove('active');
        sfxVideo.src = 'assets/projects/cartoon-sfx/sfx-showreel.mp4';
        sfxLabel.textContent = 'CARTOON SHOWREEL • FINAL MIX';
        sfxVideo.play();
    });

    btnBefore.addEventListener('click', () => {
        btnBefore.classList.add('active');
        btnShowreel.classList.remove('active');
        sfxVideo.src = 'assets/projects/cartoon-sfx/sfx-showcase.mp4';
        sfxLabel.textContent = 'BEFORE SFX • RAW ANIMATION';
        sfxVideo.play();
    });
}

if (btnFullSfx && sfxVideo) {
    btnFullSfx.addEventListener('click', () => {
        if (sfxVideo.requestFullscreen) sfxVideo.requestFullscreen();
        else if (sfxVideo.webkitRequestFullscreen) sfxVideo.webkitRequestFullscreen();
    });
}

const audioCache = {};
let activeAudio = null;

sfxPads.forEach(pad => {
    const audioSrc = pad.getAttribute('data-audio');
    if (audioSrc) {
        const preloaded = new Audio(audioSrc);
        preloaded.preload = 'auto';
        preloaded.load();
        audioCache[audioSrc] = preloaded;
    }

    pad.addEventListener('click', () => {
        const name = pad.querySelector('.sfx-name').textContent;
        const sound = audioCache[audioSrc];

        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        sfxPads.forEach(p => p.classList.remove('playing'));

        if (sound) {
            activeAudio = sound;
            activeAudio.currentTime = 0;
            pad.classList.add('playing');
            if (sfxStatus) sfxStatus.textContent = `PLAYING: ${name}`;

            activeAudio.play().catch(() => {
                if (sfxStatus) sfxStatus.textContent = `FILE NOT FOUND: ${audioSrc}`;
            });

            activeAudio.onended = () => {
                pad.classList.remove('playing');
                if (sfxStatus) sfxStatus.textContent = 'READY';
            };
        }
    });
});

// =========================================================
// 5. XỬ LÝ COPY EMAIL / ZALO & GỬI FORM (CHUẨN FIGMA)
// =========================================================
const quickCopyBtns = document.querySelectorAll('.btn-quick-copy');

quickCopyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const textToCopy = btn.getAttribute('data-copy');
        const defaultText = btn.getAttribute('data-default');
        const copiedText = btn.getAttribute('data-copied');
        const labelEl = btn.querySelector('.copy-label');

        navigator.clipboard.writeText(textToCopy).then(() => {
            btn.classList.add('copied');
            if (labelEl) labelEl.textContent = copiedText;

            setTimeout(() => {
                btn.classList.remove('copied');
                if (labelEl) labelEl.textContent = defaultText;
            }, 2500);
        });
    });
});

const contactForm = document.getElementById('project-contact-form');
const submitBtn = document.getElementById('btn-submit-brief');

if (contactForm && submitBtn) {
    const web3Endpoint = 'https://' + 'api.' + 'web3forms.com' + '/submit';
    contactForm.setAttribute('action', web3Endpoint);

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        submitBtn.textContent = 'SENDING...';

        const formData = new FormData(contactForm);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        try {
            const response = await fetch(web3Endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            });

            const result = await response.json();

            if (result.success) {
                submitBtn.classList.add('sent-success');
                submitBtn.textContent = '✓ INQUIRY SENT SUCCESSFULLY';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.classList.remove('sent-success');
                    submitBtn.textContent = 'SEND PROJECT INQUIRY ↗';
                }, 3500);
            } else {
                alert('Thông báo từ Web3Forms: ' + result.message);
                submitBtn.textContent = 'SEND PROJECT INQUIRY ↗';
            }
        } catch (error) {
            alert('Lỗi kết nối mạng, vui lòng thử lại!');
            submitBtn.textContent = 'SEND PROJECT INQUIRY ↗';
        }
    });
}

// =========================================================
// 6. ÉP NÚT [ ← BACK ] CHẠY 100% TRÊN MESSENGER & ZALO
// =========================================================
document.addEventListener('click', (e) => {
    const target = e.target.closest('a, button');
    if (!target) return;

    const text = target.textContent.trim().toUpperCase();
    if (text.includes('BACK') && !text.includes('BACKGROUND')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.location.assign('index.html#projects');
    }
}, true);
