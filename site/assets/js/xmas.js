/* Christmas 2026 seasonal layer. Shows only until 6 Jan 2027, then does nothing. */
(function(){
  if (Date.now() > Date.UTC(2027,0,6,18,30) || document.documentElement.classList.contains("xm")) return;
  var h = document.querySelector(".hero"); if (!h) return;
  var lay = document.createElement("div"); lay.className = "xm-lights"; lay.setAttribute("aria-hidden","true");
  var narrow = window.innerWidth < 700, n = narrow ? 16 : 30, sizes = [14,22,34,50,70], s = 7;
  function r(){ s = (s*9301+49297)%233280; return s/233280; }
  for (var k=0;k<n;k++){
    var sz = sizes[Math.floor(r()*sizes.length)]*(narrow?.7:1), i = document.createElement("i");
    i.style.cssText = "left:"+(35+r()*65).toFixed(1)+"%;top:"+(6+r()*70).toFixed(1)+"%;width:"+sz+"px;height:"+sz+"px;filter:blur("+(sz/14).toFixed(1)+"px);--o:"+(.45+r()*.5).toFixed(2)+";--d:"+(3+r()*5).toFixed(1)+"s;--l:-"+(r()*6).toFixed(1)+"s";
    lay.appendChild(i);
  }
  h.insertBefore(lay, h.querySelector(".wrap"));
  var ns = "http://www.w3.org/2000/svg", w = 1000, sv = document.createElementNS(ns,"svg");
  sv.setAttribute("class","xm-wire"); sv.setAttribute("viewBox","0 0 1000 70"); sv.setAttribute("preserveAspectRatio","none"); sv.setAttribute("aria-hidden","true");
  var d = "M0 6", pts = [];
  for (var x=0;x<w;x+=125){ d += " Q"+(x+62)+" 62 "+(x+125)+" 6"; pts.push([x+62,34]); }
  var p = document.createElementNS(ns,"path"); p.setAttribute("d",d); sv.appendChild(p);
  pts.forEach(function(t,j){ var c = document.createElementNS(ns,"circle"); c.setAttribute("cx",t[0]); c.setAttribute("cy",t[1]+ (j%2?0:0)); c.setAttribute("r","3.2"); c.style.animationDelay = "-"+(j*.7)+"s"; sv.appendChild(c); });
  h.insertBefore(sv, h.querySelector(".wrap"));
  var e = h.querySelector(".eyebrow");
  if (e){ var t = document.createElement("p"); t.className = "xm-tag"; t.textContent = "Season of Light"; e.parentNode.insertBefore(t, e); }
  var g = document.createElement("div"); g.className = "xm-greet"; g.textContent = "Warm wishes this festive season \u00b7 P Square"; document.body.appendChild(g);
  setTimeout(function(){ g.remove(); }, 9500);
})();
