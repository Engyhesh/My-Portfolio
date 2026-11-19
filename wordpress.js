const videos = document.querySelectorAll(".video-frame video");

videos.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;

    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("loop", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const playVideo = () => {
        video.play().catch(() => {});
    };

    if (video.readyState >= 2) {
        playVideo();
    } else {
        video.addEventListener("loadeddata", playVideo, { once: true });
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                playVideo();
            } else {
                video.pause();
            }
        });
    }, {
        threshold: 0.1
    });

    observer.observe(video);
});