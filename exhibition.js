// =========================================================
// TRÌNH ĐIỀU KHIỂN TRIỂN LÃM DỰ ÁN ĐA NĂNG (DÙNG CHUNG)
// =========================================================

// 1. Lấy cấu hình của từng trang dự án (Mặc định là Quỷ Long nếu không khai báo riêng)
const config = window.PROJECT_CONFIG || {
    folder: "assets/projects/quy-long/stills",
    prefix: "doc (",
    suffix: ").webp",
    startPage: 5,
    endPage: 96
};

const artbookPages = [];
for (let i = config.startPage; i <= config.endPage; i++) {
    artbookPages.push(`${config.folder}/${config.prefix}${i}${config.suffix}`);
}

let currentPage = 0;

const artbookImg = document.getElementById("artbook-img");
const pageCounter = document.getElementById("page-counter");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

function updatePage() {
    if (!artbookImg) return;
    artbookImg.src = artbookPages[currentPage];
    const currentNum = String(currentPage + 1).padStart(2, "0");
    const totalNum = String(artbookPages.length).padStart(2, "0");
    pageCounter.textContent = `PAGE: ${currentNum} / ${totalNum}`;
}

if (btnPrev && btnNext) {
    btnPrev.addEventListener("click", () => {
        currentPage = (currentPage - 1 + artbookPages.length) % artbookPages.length;
        updatePage();
    });

    btnNext.addEventListener("click", () => {
        currentPage = (currentPage + 1) % artbookPages.length;
        updatePage();
    });

    document.addEventListener("keydown", (e) => {
        const viewArtbook = document.getElementById("view-artbook");
        if (viewArtbook && !viewArtbook.classList.contains("d-none")) {
            if (e.key === "ArrowLeft") btnPrev.click();
            if (e.key === "ArrowRight") btnNext.click();
        }
    });
}

// 2. Chuyển đổi qua lại giữa Tab 01 (Artbook) và Tab 02 (Video) — Chỉ chạy nếu trang có nút Video
const tabArtbook = document.getElementById("tab-artbook");
const tabTrailer = document.getElementById("tab-trailer");
const viewArtbook = document.getElementById("view-artbook");
const viewTrailer = document.getElementById("view-trailer");
const trailerVideo = document.getElementById("trailer-video");

if (tabArtbook && tabTrailer && viewTrailer) {
    tabArtbook.addEventListener("click", () => {
        tabArtbook.classList.add("active");
        tabTrailer.classList.remove("active");
        viewArtbook.classList.remove("d-none");
        viewTrailer.classList.add("d-none");
        if (trailerVideo) trailerVideo.pause();
    });

    tabTrailer.addEventListener("click", () => {
        tabTrailer.classList.add("active");
        tabArtbook.classList.remove("active");
        viewTrailer.classList.remove("d-none");
        viewArtbook.classList.add("d-none");
    });
}

// =========================================================
// XỬ LÝ TOÀN BỘ NÚT [ FULLSCREEN ] GIỮ NGUYÊN THANH ĐIỀU KHIỂN
// =========================================================
document.querySelectorAll('.ctrl-btn').forEach(btn => {
    if (btn.textContent.includes('FULLSCREEN') || btn.id.includes('fullscreen')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const parentStage = btn.closest('.exhibition-stage');
            if (!parentStage) return;

            if (!document.fullscreenElement) {
                if (parentStage.requestFullscreen) {
                    parentStage.requestFullscreen();
                } else if (parentStage.webkitRequestFullscreen) {
                    parentStage.webkitRequestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        });
    }
});

// Tự động cập nhật chữ trên nút bấm khi vào/thoát chế độ toàn màn hình
document.addEventListener('fullscreenchange', () => {
    const isFull = !!document.fullscreenElement;
    document.querySelectorAll('.ctrl-btn').forEach(btn => {
        if (btn.textContent.includes('FULLSCREEN') || btn.id.includes('fullscreen')) {
            btn.textContent = isFull ? '[ ✕ EXIT FULLSCREEN ]' : '[ ⛶ FULLSCREEN ]';
        }
    });
});

// =========================================================
// ĐẢM BẢO NÚT [ ← BACK ] LUÔN HOẠT ĐỘNG TRÊN ĐIỆN THOẠI & MESSENGER
// =========================================================
document.querySelectorAll('a, button').forEach(el => {
    const text = el.textContent.trim().toUpperCase();
    if (text.includes('BACK') && !text.includes('BACKGROUND')) {
        // Xóa bỏ sự kiện history.back() cũ nếu có
        el.removeAttribute('onclick');
        if (el.tagName === 'A') {
            el.setAttribute('href', 'index.html#projects');
        }
        el.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'index.html#projects';
        });
    }
});

// Khởi chạy trang đầu tiên
updatePage();