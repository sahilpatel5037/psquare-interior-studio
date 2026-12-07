document.querySelectorAll(".vt__btn[data-yt]").forEach(function (b) {
  b.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.yt + "?autoplay=1&rel=0";
    f.title = b.getAttribute("aria-label").replace("Play video: ", "");
    f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    var d = document.createElement("div");
    d.className = "vt__btn";
    d.appendChild(f);
    b.replaceWith(d);
  }, { once: true });
});
