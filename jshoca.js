document.addEventListener("DOMContentLoaded", function () {
    const bgImages = [
        "PICTURE/NEN/NEN1.jpg",
        "PICTURE/NEN/NEN2.jpg",
        "PICTURE/NEN/NEN3.jpg",
        "PICTURE/NEN/NEN4.jpg",
        "PICTURE/NEN/NEN5.jpg",
        "PICTURE/NEN/NEN6.jpg"
    ];

    let index = 0;

    // Thiết lập nền ban đầu
    document.body.style.backgroundImage = `url('${bgImages[index]}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundPosition = "center";

 document.getElementById("changeimg").addEventListener("click", function() {
        index = (index + 1) % bgImages.length;
        document.body.style.backgroundImage = `url('${bgImages[index]}')`;
    });

    /* --------------------------- ÂM NHẠC ---------------------------- */
    const player = document.getElementById("audioplayer");
    const selectMusic = document.getElementById("music");
    const btnToggle = document.getElementById("toggleMusic");
    const volume = document.getElementById("volume");
    const volLabel = document.getElementById("volLabel");

    let isPlaying = false;

    // Nhạc mặc định
    const defaultMusic = "MEDIA/aquatic.mp3";
    player.src = defaultMusic;

    // Tự chạy nhạc khi load trang
    player.play().then(() => {
        isPlaying = true;
        btnToggle.textContent = "OFF"; // OFF = tắt nhạc
    }).catch(() => { });

    // Đổi bài nhạc
    selectMusic.addEventListener("change", function () {
        if (this.value) {
            player.src = this.value;
            player.play();
            isPlaying = true;
            btnToggle.textContent = "OFF";
        }
    });

    // Bật / Tắt nhạc
    btnToggle.addEventListener("click", function () {
        if (isPlaying) {
            player.pause();
            isPlaying = false;
            btnToggle.textContent = "ON";
        } else {
            player.play();
            isPlaying = true;
            btnToggle.textContent = "OFF";
        }
    });

    // Điều chỉnh âm lượng
    volume.addEventListener("input", function () {
        player.volume = this.value;
        volLabel.textContent = Math.round(this.value * 100) + "%";
    });

    // Khi nhạc chạy hết
    player.addEventListener("ended", function () {
        isPlaying = false;
        btnToggle.textContent = "ON";
    });
    
});