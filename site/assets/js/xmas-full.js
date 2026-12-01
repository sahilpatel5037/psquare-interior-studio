/* P Square Christmas 2026 festive theme. Active only until 6 Jan 2027 (IST), then does nothing and the original site shows. */
(function(){
  var END = Date.UTC(2027,0,6,18,30);
  if (Date.now() > END || !document.documentElement.classList.contains("xm")) { document.documentElement.classList.remove("xm"); return; }
  var D = document, R = D.documentElement; R.classList.add("xm");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seed = 11; function rnd(){ seed = (seed*9301+49297)%233280; return seed/233280; }
  function uri(svg){ return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  var star = function(cx,cy,r,f){ var p=[],i; for(i=0;i<8;i++){ var a=Math.PI/4*i-Math.PI/2, rr=(i%2?r*.42:r); p.push((cx+rr*Math.cos(a)).toFixed(1)+","+(cy+rr*Math.sin(a)).toFixed(1)); } return '<polygon points="'+p.join(" ")+'" fill="'+f+'"/>'; };
  /* divider ornament */
  var orn = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 26"><defs><linearGradient id="a" x1="0" x2="1"><stop offset="0" stop-color="#D6B476" stop-opacity="0"/><stop offset="1" stop-color="#D6B476"/></linearGradient><linearGradient id="b" x1="1" x2="0"><stop offset="0" stop-color="#D6B476" stop-opacity="0"/><stop offset="1" stop-color="#D6B476"/></linearGradient></defs><rect x="20" y="12.5" width="205" height="1" fill="url(#a)"/><rect x="295" y="12.5" width="205" height="1" fill="url(#b)"/>'+star(260,13,11,"#EED6A2")+'<circle cx="236" cy="13" r="3" fill="#B2303A"/><circle cx="284" cy="13" r="3" fill="#B2303A"/><circle cx="226" cy="13" r="1.6" fill="#D6B476"/><circle cx="294" cy="13" r="1.6" fill="#D6B476"/></svg>';
  var smallStar = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 10"><defs><linearGradient id="a"><stop offset="0" stop-color="#D6B476"/><stop offset="1" stop-color="#D6B476" stop-opacity="0"/></linearGradient></defs>'+star(5,5,5,"#EED6A2")+'<rect x="16" y="4.5" width="54" height="1" fill="url(#a)"/></svg>';
  var berry = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 76"><path d="M76 4C60 6 46 14 40 30c14 0 30-8 36-26z" fill="#2F6B4C"/><path d="M70 22C58 22 46 30 44 44c12 0 24-8 26-22z" fill="#245A3F"/><path d="M76 4C62 8 52 16 44 30" stroke="#8FC1A0" stroke-width=".8" fill="none" opacity=".6"/><circle cx="52" cy="14" r="5.5" fill="#B2303A"/><circle cx="62" cy="22" r="5" fill="#9E2832"/><circle cx="55" cy="25" r="4.6" fill="#C23A40"/><circle cx="50.6" cy="12" r="1.6" fill="#fff" opacity=".55"/></svg>';
  /* pine sprig */
  var n = '', t, i;
  function pt(t){ var x=(1-t)*(1-t)*290+2*(1-t)*t*150+t*t*34, y=(1-t)*(1-t)*8+2*(1-t)*t*70+t*t*270; return [x,y]; }
  for (i=0;i<46;i++){ t=i/46; var p=pt(t), q=pt(t+.02), ang=Math.atan2(q[1]-p[1],q[0]-p[0]), len=46-t*24+rnd()*8;
    [-1,1].forEach(function(s){ var a=ang+s*(.95+rnd()*.25), x2=p[0]+Math.cos(a)*len, y2=p[1]+Math.sin(a)*len, c=rnd()>.8?"#D6B476":(rnd()>.5?"#4C8F69":"#2F6B4C");
      n += '<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round" opacity="'+(c==="#D6B476"?.7:.9)+'"/>'; }); }
  var stem = '<path d="M290 8Q150 70 34 270" stroke="#6B5430" stroke-width="3" fill="none" stroke-linecap="round"/>';
  var bs = ''; [[205,62],[216,70],[210,78],[110,150],[121,157],[112,164]].forEach(function(b){ bs += '<circle cx="'+b[0]+'" cy="'+b[1]+'" r="6" fill="#B2303A"/><circle cx="'+(b[0]-2)+'" cy="'+(b[1]-2)+'" r="1.8" fill="#fff" opacity=".5"/>'; });
  var cone = '<g transform="translate(150 118) rotate(24)"><ellipse rx="9" ry="14" fill="#7A5A2E"/><path d="M-8 -6l8 6 8-6M-8 2l8 6 8-6" stroke="#B88F52" stroke-width="1.4" fill="none"/></g>';
  var sprig = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 290">'+stem+n+cone+bs+'</svg>';
  R.style.setProperty("--orn", uri(orn)); R.style.setProperty("--star", uri(smallStar)); R.style.setProperty("--berry", uri(berry)); R.style.setProperty("--sp", uri(sprig));

  function ready(){
    var h = D.querySelector(".hero"); if (!h) return;
    var wrap = h.querySelector(".wrap"), narrow = window.innerWidth < 760;
    /* bokeh lights */
    var lay = D.createElement("div"); lay.className = "xm-lights"; lay.setAttribute("aria-hidden","true");
    var cnt = narrow?14:28, sizes=[14,22,34,50,70], k;
    for (k=0;k<cnt;k++){ var sz = sizes[Math.floor(rnd()*5)]*(narrow?.7:1), el = D.createElement("i");
      el.style.cssText = "left:"+(30+rnd()*70).toFixed(1)+"%;top:"+(8+rnd()*72).toFixed(1)+"%;width:"+sz+"px;height:"+sz+"px;filter:blur("+(sz/14).toFixed(1)+"px);--o:"+(.4+rnd()*.5).toFixed(2)+";--d:"+(3+rnd()*5).toFixed(1)+"s;--l:-"+(rnd()*6).toFixed(1)+"s";
      lay.appendChild(el); }
    h.insertBefore(lay, wrap);
    /* sprigs */
    var sr = D.createElement("div"); sr.className = "xm-sprig r"; sr.setAttribute("aria-hidden","true"); h.insertBefore(sr, wrap);
    var bk = D.getElementById("book"); if (bk){ var sl = D.createElement("div"); sl.className = "xm-sprig l"; sl.setAttribute("aria-hidden","true"); bk.appendChild(sl); }
    /* garland with baubles */
    var ns = "http://www.w3.org/2000/svg", g = D.createElementNS(ns,"svg"); g.setAttribute("class","xm-garland"); g.setAttribute("aria-hidden","true"); h.insertBefore(g, wrap);
    function draw(){
      var W = Math.max(320, window.innerWidth), H = W<760?64:96, seg = W<760?110:150, s = "", x, j = 0, dp = "M0 6";
      g.setAttribute("viewBox","0 0 "+W+" "+H); g.setAttribute("preserveAspectRatio","none");
      var cols = ["#B2303A","#D6B476","#1F5C43","#B2303A"];
      for (x=0; x<W; x+=seg){ var mx = x+seg/2, ex = x+seg, dip = W<760?22:34; dp += " Q"+mx+" "+(6+dip*2)+" "+ex+" 6";
        var ly = 6+dip; s += '<circle class="l" style="animation-delay:-'+(j*.8).toFixed(1)+'s" cx="'+mx+'" cy="'+ly+'" r="3.4" fill="#FFD88C"/>';
        if (j%2===0){ var by = ly+(W<760?10:16), r = W<760?7:10, c = cols[(j/2)%cols.length|0];
          s += '<g class="b"><line x1="'+mx+'" y1="'+ly+'" x2="'+mx+'" y2="'+by+'" stroke="#D6B476" stroke-width="1"/><rect x="'+(mx-2.5)+'" y="'+(by-2)+'" width="5" height="4" fill="#D6B476"/><circle cx="'+mx+'" cy="'+(by+r)+'" r="'+r+'" fill="'+c+'"/><circle cx="'+(mx-r*.35)+'" cy="'+(by+r*.65)+'" r="'+(r*.28)+'" fill="#fff" opacity=".5"/></g>'; }
        j++; }
      g.innerHTML = '<path class="w" d="'+dp+'"/>'+s;
    }
    draw(); var rt; window.addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(draw, 200); });
    /* hero tag */
    var e = h.querySelector(".eyebrow");
    if (e){ var tg = D.createElement("p"); tg.className = "xm-tag"; tg.textContent = "Merry Christmas \u00b7 Happy New Year"; e.parentNode.insertBefore(tg, e); }
    /* footer wish */
    var f = D.querySelector("footer .wrap, footer");
    if (f){ var w = D.createElement("p"); w.className = "xm-wish"; w.innerHTML = "Wishing you a warm Christmas and a beautiful new year.<small>With love, the P Square family</small>"; f.insertBefore(w, f.firstChild); }
    /* greeting pill */
    var gr = D.createElement("div"); gr.className = "xm-greet"; gr.textContent = "Merry Christmas from P Square"; D.body.appendChild(gr); setTimeout(function(){ gr.remove(); }, 10500);
    /* snow */
    if (!reduce){
      var cv = D.createElement("canvas"); cv.className = "xm-snow"; cv.setAttribute("aria-hidden","true"); D.body.appendChild(cv);
      var cx = cv.getContext("2d"), W2, H2, fl = [];
      function size(){ W2 = cv.width = window.innerWidth; H2 = cv.height = window.innerHeight; }
      size(); window.addEventListener("resize", size);
      var N = Math.min(narrow?26:60, Math.round(W2*H2/24000));
      for (k=0;k<N;k++) fl.push({x:Math.random()*W2,y:Math.random()*H2,r:.7+Math.random()*1.9,v:.25+Math.random()*.7,a:.3+Math.random()*.5,p:Math.random()*6.28,s:.4+Math.random()*.8});
      (function tick(){
        cx.clearRect(0,0,W2,H2);
        for (var q=0;q<fl.length;q++){ var f2 = fl[q]; f2.y += f2.v; f2.p += .012; f2.x += Math.sin(f2.p)*f2.s*.5;
          if (f2.y > H2+4){ f2.y = -4; f2.x = Math.random()*W2; } if (f2.x > W2+4) f2.x = -4; if (f2.x < -4) f2.x = W2+4;
          cx.beginPath(); cx.arc(f2.x,f2.y,f2.r,0,6.283); cx.fillStyle = "rgba(255,246,226,"+f2.a+")"; cx.fill(); }
        requestAnimationFrame(tick);
      })();
    }
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", ready); else ready();
})();

/* Premium pass: layered snow, Christmas / New Year countdown, New Year wording after 25 Dec. */
(function(){
  var R = document.documentElement; if (!R.classList.contains("xm")) return;
  var D = document, XMAS = Date.UTC(2026,11,24,18,30), NY = Date.UTC(2026,11,31,18,30);
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function run(){
    var h = D.querySelector(".hero"); if (!h) return;
    var phase = function(){ var n = Date.now(); return n < XMAS ? "xmas" : (n < NY ? "ny" : "ny2027"); };
    /* countdown */
    var strip = h.querySelector(".strip"), box = D.createElement("div"); box.className = "xm-count"; box.setAttribute("role","timer"); box.setAttribute("aria-live","off");
    box.innerHTML = '<span class="xm-c-l"></span><span class="xm-c-n"></span>';
    if (strip) strip.parentNode.insertBefore(box, strip); else h.querySelector(".wrap").appendChild(box);
    var lab = box.querySelector(".xm-c-l"), num = box.querySelector(".xm-c-n");
    function pad(x){ return x < 10 ? "0"+x : ""+x; }
    function fmt(ms){ var s = Math.max(0, Math.floor(ms/1000)), d = Math.floor(s/86400), hh = Math.floor(s%86400/3600), m = Math.floor(s%3600/60), sc = s%60;
      return '<b>'+d+'</b><i>days</i><b>'+pad(hh)+'</b><i>hrs</i><b>'+pad(m)+'</b><i>min</i><b>'+pad(sc)+'</b><i>sec</i>'; }
    function tick(){
      var p = phase(), tg = D.querySelector(".xm-tag"), gr = D.querySelector(".xm-greet"), wish = D.querySelector(".xm-wish");
      if (p === "xmas"){ lab.textContent = "Christmas in"; num.innerHTML = fmt(XMAS - Date.now()); }
      else if (p === "ny"){ lab.textContent = "New Year in"; num.innerHTML = fmt(NY - Date.now());
        if (tg) tg.textContent = "Merry Christmas \u00b7 Happy New Year 2027";
        if (gr) gr.textContent = "Happy New Year from P Square"; }
      else { lab.textContent = "Happy New Year"; num.innerHTML = '<b class="y">2027</b>';
        if (tg) tg.textContent = "Happy New Year 2027";
        if (gr) gr.textContent = "Happy New Year from P Square";
        if (wish) wish.innerHTML = "Here is to a beautiful new year, and to spaces you love.<small>With love, the P Square family</small>"; }
    }
    tick(); setInterval(tick, 1000);
    if (reduce) return;
    /* back snow layer inside the hero, behind the headline, with scroll parallax */
    var cv = D.createElement("canvas"); cv.className = "xm-snow-back"; cv.setAttribute("aria-hidden","true");
    h.insertBefore(cv, h.querySelector(".wrap"));
    var cx = cv.getContext("2d"), W, H, fl = [], k, narrow = window.innerWidth < 760;
    function size(){ W = cv.width = h.clientWidth; H = cv.height = h.clientHeight; }
    size(); window.addEventListener("resize", size);
    var N = narrow ? 22 : 52;
    for (k=0;k<N;k++) fl.push({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.3,v:.12+Math.random()*.32,a:.18+Math.random()*.32,p:Math.random()*6.28,s:.3+Math.random()*.5});
    var sy = 0; window.addEventListener("scroll", function(){ sy = window.scrollY || 0; }, {passive:true});
    (function loop(){
      if (sy < H + 50){
        cx.clearRect(0,0,W,H); var off = sy*.18;
        for (var q=0;q<fl.length;q++){ var f = fl[q]; f.y += f.v; f.p += .008; f.x += Math.sin(f.p)*f.s*.4;
          if (f.y > H+6) { f.y = -6; f.x = Math.random()*W; }
          var yy = (f.y - off) % (H+12); if (yy < -6) yy += H+12;
          cx.beginPath(); cx.arc(f.x, yy, f.r, 0, 6.283); cx.fillStyle = "rgba(255,244,222,"+f.a+")"; cx.fill(); }
      }
      requestAnimationFrame(loop);
    })();
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", run); else run();
})();
