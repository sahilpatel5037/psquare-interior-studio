(function(){
  var cfg=window.PSQ_CONFIG||{};
  var on=cfg.YOUTUBE_LIVE===true||/[?&]yt=1\b/.test(location.search);
  if(!on||!cfg.YOUTUBE_CHANNEL_ID||cfg.YOUTUBE_CHANNEL_ID.indexOf("UC")!==0)return;
  document.querySelectorAll("[data-yt]").forEach(function(e){e.hidden=false;});
  var f=document.querySelector("iframe[data-yt-src]");
  if(f)f.src="https://www.youtube-nocookie.com/embed/videoseries?list=UU"+cfg.YOUTUBE_CHANNEL_ID.slice(2);
  if(cfg.YOUTUBE_URL)document.querySelectorAll("[data-yt-link]").forEach(function(a){a.href=cfg.YOUTUBE_URL;});
})();
