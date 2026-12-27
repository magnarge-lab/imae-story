(() => {
 const video = document.getElementById("imae-brand-film");
 const button = document.getElementById("imae-film-play");
 if (!video || !button) return;
 button.addEventListener("click", async () => {
   // Playback is always initiated by an explicit viewer gesture.
   try {
     if (video.paused) { await video.play(); video.focus({preventScroll:true}); }
     else { video.pause(); }
   } catch (_) { video.focus(); }
 });
 const sync = () => {
   button.querySelector(".en").textContent = video.paused ? "Play film" : "Pause film";
   button.querySelector(".th").textContent = video.paused ? "เล่นภาพยนตร์" : "หยุดชั่วคราว";
 };
 for (const name of ["play","pause","ended"]) video.addEventListener(name, sync);
})();
