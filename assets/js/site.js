/* Hangover Studio — site.js: header, menu, form, dataLayer events */
(function(){
  "use strict";
  var dl = window.dataLayer = window.dataLayer || [];
  var top = document.querySelector(".site-top");
  var track = document.getElementById("track");

  function updateHeader(){
    if(!top) return;
    /* on the home the header turns solid when the case cards arrive (end of the journey), elsewhere after 10px */
    /* home: the header steps aside during the journey and comes back, solid, at its end (or while a link in it has the focus) */
    var journey = track && !document.body.classList.contains("no-gl");
    var end = journey ? track.offsetTop + (track.offsetHeight - window.innerHeight) * .94 : 0;   /* the top bar comes back last, after the cards and the head of the Casi page */   /* the cards are in place at 90% of the journey */
    var hide = journey && window.scrollY > 10 && window.scrollY < end && !top.contains(document.activeElement) && !document.body.classList.contains("menu-open");
    top.classList.toggle("j-hide", hide);
    top.classList.toggle("solid", window.scrollY > 10);
  }
  window.addEventListener("scroll", updateHeader, {passive:true});
  window.addEventListener("resize", updateHeader);
  updateHeader();

  /* mobile menu */
  var btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if(btn && menu){
    btn.addEventListener("click", function(){
      var open = menu.classList.toggle("open");
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Chiudi" : "Menu";
    });
    var closeMenu = function(){ menu.classList.remove("open"); document.body.classList.remove("menu-open"); btn.setAttribute("aria-expanded","false"); btn.textContent="Menu"; };
    menu.addEventListener("click", function(e){ if(e.target.closest("a")) closeMenu(); });
    /* Escape closes the menu and gives the focus back to its button */
    document.addEventListener("keydown", function(e){ if(e.key === "Escape" && menu.classList.contains("open")){ closeMenu(); btn.focus(); } });
  }

  /* events */
  document.addEventListener("click", function(e){
    var a = e.target.closest("a"); if(!a) return;
    if(a.classList.contains("door")||a.classList.contains("work")) dl.push({event:"case_open", case_name:a.dataset.case || ""});
    var href = a.getAttribute("href") || "";
    if(href.indexOf("mailto:") === 0) dl.push({event:"contact_click", contact_method:"email"});
    if(href.indexOf("tel:") === 0) dl.push({event:"contact_click", contact_method:"phone"});
    if(href.indexOf("wa.me") > -1) dl.push({event:"contact_click", contact_method:"whatsapp"});
  });

  /* contact form: posts to the endpoint in data-endpoint (Formspree or similar) */
  var form = document.getElementById("contact-form");
  if(form){
    var msg = document.getElementById("form-msg");
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var ep = form.getAttribute("data-endpoint") || "";
      if(!ep || ep.indexOf("XXXX") > -1){ msg.textContent = "Modulo non ancora collegato: manca l'endpoint di invio."; return; }
      msg.textContent = "Invio in corso…";
      var fd = new FormData(form);
      fetch(ep, {method:"POST", body:fd, headers:{Accept:"application/json"}})
        .then(function(r){
          if(!r.ok) throw new Error();
          form.reset();
          msg.textContent = "Richiesta inviata. Ti ricontattiamo a breve.";
          /* event_id: the same id for the Meta Pixel and the Conversions API (deduplication);
             user_data: for Google Ads enhanced conversions and CAPI matching, read by GTM (the tags respect the consent) */
          dl.push({event:"generate_lead", form_name:"contatti", event_id:"lead_" + Date.now() + "_" + Math.random().toString(36).slice(2,8),
            lead_goal:(fd.get("obiettivo") || ""), user_data:{email:(fd.get("email") || "").trim().toLowerCase()}});
        })
        .catch(function(){ msg.textContent = "Invio non riuscito. Scrivici via email."; });
    });
  }
})();

/* case dock: list toggle + keyboard arrows */
(function(){
  "use strict";
  var dock = document.querySelector(".dock"); if(!dock) return;
  var btn = dock.querySelector(".dock-all"), list = document.getElementById("dock-list");
  function setOpen(o){ list.hidden = !o; btn.setAttribute("aria-expanded", o ? "true" : "false"); }
  btn.addEventListener("click", function(e){ e.stopPropagation(); setOpen(list.hidden); });
  document.addEventListener("click", function(e){ if(!dock.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){ setOpen(false); return; }
    var tag = (e.target.tagName || "").toLowerCase();
    if(tag === "input" || tag === "textarea" || tag === "select" || e.metaKey || e.ctrlKey || e.altKey) return;
    var a = e.key === "ArrowLeft" ? dock.querySelector(".dock-prev") : e.key === "ArrowRight" ? dock.querySelector(".dock-next") : null;
    if(a){ e.preventDefault(); location.href = a.href; }
  });
})();

/* without WebGL the portal anchor is hidden: send #porte to the static index */
(function(){
  if(location.hash !== "#porte") return;
  setTimeout(function(){ if(document.body.classList.contains("no-gl")){ var c = document.getElementById("casi"); if(c) c.scrollIntoView(); } }, 400);
})();

/* inner pages always open from the top on a fresh visit (back/forward keeps the position).
   Some hosts (the Claude preview) restore the previous page's scroll a moment after load, so the reset is
   repeated for the first second, and stops as soon as the visitor scrolls, clicks or presses a key. */
(function(){
  if(location.hash) return;
  var nav = (performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || {};
  if(nav.type === "back_forward") return;
  var done = false, t0 = Date.now();
  function stop(){ done = true; }
  ["wheel","touchstart","keydown","mousedown"].forEach(function(ev){ addEventListener(ev, stop, {passive:true, once:true}); });
  function top(){
    if(done) return;
    if(window.scrollY > 0){ var el = document.querySelector("main") || document.body; try{ el.scrollIntoView({block:"start"}); }catch(e){} window.scrollTo(0, 0); }
    if(Date.now() - t0 < 1200) requestAnimationFrame(top);
  }
  window.scrollTo(0, 0); top();
  addEventListener("load", function(){ t0 = Date.now(); top(); });
})();

/* cookie banner: Consent Mode v2 update. Placeholder until a certified CMP (Cookiebot, Iubenda) is in place */
(function(){
  var box = document.getElementById("cookie"); if(!box) return;
  var KEY = "hs-consent", v = null;
  try{ v = localStorage.getItem(KEY); }catch(e){}
  function apply(state){
    if(typeof gtag === "function") gtag("consent", "update", {ad_storage:state, ad_user_data:state, ad_personalization:state, analytics_storage:state});
  }
  if(v){ apply(v); } else { box.hidden = false; }
  box.addEventListener("click", function(e){
    var b = e.target.closest("[data-cookie]"); if(!b) return;
    var state = b.getAttribute("data-cookie");
    try{ localStorage.setItem(KEY, state); }catch(err){}
    apply(state); box.hidden = true;
  });
  document.addEventListener("click", function(e){ if(e.target.closest("[data-cookie-open]")){ box.hidden = false; var f = box.querySelector("button"); if(f) f.focus(); } });
})();

/* case index: filter by goal */
(function(){
  var list = document.getElementById("case-list"); if(!list) return;
  var chips = document.querySelectorAll(".chip[data-filter]");
  chips.forEach(function(ch){
    ch.addEventListener("click", function(){
      var f = ch.getAttribute("data-filter");
      chips.forEach(function(c){ c.setAttribute("aria-pressed", c === ch ? "true" : "false"); });
      list.querySelectorAll("li[data-kind]").forEach(function(li){ li.hidden = !(f === "tutti" || li.getAttribute("data-kind") === f); });
    });
  });
})();

/* contact form: preset the goal from ?obiettivo= */
(function(){
  var sel = document.getElementById("f-obiettivo"); if(!sel) return;
  var m = location.search.match(/[?&]obiettivo=([a-z]+)/); if(!m) return;
  for(var i = 0; i < sel.options.length; i++){ if(sel.options[i].value === m[1]){ sel.selectedIndex = i; break; } }
})();

/* highlights draw in when they enter the screen */
(function(){
  if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var marks = document.querySelectorAll("mark.hl"); if(!marks.length) return;
  document.documentElement.classList.add("hl-anim");
  /* a highlight that wraps is drawn line after line, as a hand would: the mark is split into its lines at the moment
     it enters the screen, each line gets its own duration (by length) and starts when the previous one ends */
  function split(m){
    if(m.children.length || m.classList.contains("hl-split")) return;
    var txt = m.textContent, words = txt.split(/(\s+)/), frag = document.createDocumentFragment(), spans = [];
    words.forEach(function(w){ if(!w) return; if(/^\s+$/.test(w)){ frag.appendChild(document.createTextNode(w)); return; } var sp = document.createElement("span"); sp.textContent = w; spans.push(sp); frag.appendChild(sp); });
    m.textContent = ""; m.appendChild(frag);
    var lines = [], last = null;
    spans.forEach(function(sp){ var t = Math.round(sp.getBoundingClientRect().top); if(last === null || Math.abs(t - last) > 4){ lines.push([]); last = t; } lines[lines.length - 1].push(sp); });
    if(lines.length < 2){ m.textContent = txt; return; }
    var widths = lines.map(function(l){ var a = l[0].getBoundingClientRect(), b = l[l.length - 1].getBoundingClientRect(); return b.right - a.left; });
    var max = Math.max.apply(null, widths), out = document.createDocumentFragment(), delay = .15;
    lines.forEach(function(l, i){
      var ln = document.createElement("span"); ln.className = "hl-ln";
      var d = .28 + .5 * widths[i] / max;
      ln.style.setProperty("--d", d.toFixed(2) + "s"); ln.style.setProperty("--dl", delay.toFixed(2) + "s"); delay += d;
      ln.textContent = l.map(function(sp){ return sp.textContent; }).join(" ");
      out.appendChild(ln); if(i < lines.length - 1) out.appendChild(document.createTextNode(" "));
    });
    m.textContent = ""; m.appendChild(out); m.classList.add("hl-split"); m.style.setProperty("--cd", (delay * .6).toFixed(2) + "s");
  }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var m = e.target; io.unobserve(m); split(m); requestAnimationFrame(function(){ requestAnimationFrame(function(){ m.classList.add("in"); }); }); } }); }, {rootMargin:"0px 0px -12% 0px"});
  marks.forEach(function(m){ io.observe(m); });
})();

/* video: the Vimeo player loads only when the visitor presses play */
(function(){
  document.querySelectorAll(".vframe[data-vid] .vplay").forEach(function(b){
    b.addEventListener("click", function(){
      var f = b.parentNode, id = f.getAttribute("data-vid");
      var ifr = document.createElement("iframe");
      ifr.src = "https://player.vimeo.com/video/" + id + "?autoplay=1&title=0&byline=0&portrait=0&dnt=1";
      ifr.title = b.getAttribute("aria-label").replace("Guarda il video: ", "");
      ifr.allow = "autoplay; fullscreen; picture-in-picture"; ifr.setAttribute("allowfullscreen", "");
      f.classList.add("on"); f.appendChild(ifr); ifr.focus();
      (window.dataLayer = window.dataLayer || []).push({event:"video_play", video_provider:"vimeo", video_id:id, video_title:ifr.title});
    });
  });
})();

/* where the page's host blocks the Vimeo player (e.g. a preview), show a link to the video instead of an empty frame */
document.addEventListener("securitypolicyviolation", function(e){
  if(!/vimeo/.test(e.blockedURI || "")) return;
  document.querySelectorAll(".vframe.on iframe").forEach(function(ifr){
    var f = ifr.parentNode, id = f.getAttribute("data-vid"); ifr.remove(); f.classList.remove("on");
    if(!f.querySelector(".vlink")){ var a = document.createElement("a"); a.className = "vlink"; a.href = "https://vimeo.com/" + id; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Guarda su Vimeo ↗"; f.appendChild(a); }
  });
});

/* case pages: filter the optimisation log by area */
(function(){
  document.querySelectorAll(".c2-filt").forEach(function(g){
    var log = g.parentNode.nextElementSibling; if(!log) return;
    g.addEventListener("click", function(ev){
      var b = ev.target.closest("button"); if(!b) return;
      var a = b.getAttribute("data-a");
      g.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      log.querySelectorAll(".c2-lr[data-a]").forEach(function(r){ r.hidden = !(a === "*" || r.getAttribute("data-a") === a); });
    });
  });
})();

/* case pages: few signature moments, not everything moves.
   numbers come into focus (the hangover theme), the chart draws, bars fill, the last dot drops and hangs */
(function(){
  var root = document.querySelector(".c2"); if(!root || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("c2-anim");
  var fx = [].slice.call(root.querySelectorAll(".c2-tile b,.c2-nums .c2-rows b"));
  fx.forEach(function(el, i){ el.classList.add("fx"); el.style.setProperty("--d", (i % 4) * 0.12 + "s"); });
  var els = fx.concat([].slice.call(root.querySelectorAll(".chart-wrap,.c2-exports .ex,.c2-last h2")));
  /* a highlight that wraps is drawn line after line, as a hand would: the mark is split into its lines at the moment
     it enters the screen, each line gets its own duration (by length) and starts when the previous one ends */
  function split(m){
    if(m.children.length || m.classList.contains("hl-split")) return;
    var txt = m.textContent, words = txt.split(/(\s+)/), frag = document.createDocumentFragment(), spans = [];
    words.forEach(function(w){ if(!w) return; if(/^\s+$/.test(w)){ frag.appendChild(document.createTextNode(w)); return; } var sp = document.createElement("span"); sp.textContent = w; spans.push(sp); frag.appendChild(sp); });
    m.textContent = ""; m.appendChild(frag);
    var lines = [], last = null;
    spans.forEach(function(sp){ var t = Math.round(sp.getBoundingClientRect().top); if(last === null || Math.abs(t - last) > 4){ lines.push([]); last = t; } lines[lines.length - 1].push(sp); });
    if(lines.length < 2){ m.textContent = txt; return; }
    var widths = lines.map(function(l){ var a = l[0].getBoundingClientRect(), b = l[l.length - 1].getBoundingClientRect(); return b.right - a.left; });
    var max = Math.max.apply(null, widths), out = document.createDocumentFragment(), delay = .15;
    lines.forEach(function(l, i){
      var ln = document.createElement("span"); ln.className = "hl-ln";
      var d = .28 + .5 * widths[i] / max;
      ln.style.setProperty("--d", d.toFixed(2) + "s"); ln.style.setProperty("--dl", delay.toFixed(2) + "s"); delay += d;
      ln.textContent = l.map(function(sp){ return sp.textContent; }).join(" ");
      out.appendChild(ln); if(i < lines.length - 1) out.appendChild(document.createTextNode(" "));
    });
    m.textContent = ""; m.appendChild(out); m.classList.add("hl-split"); m.style.setProperty("--cd", (delay * .6).toFixed(2) + "s");
  }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var m = e.target; io.unobserve(m); split(m); requestAnimationFrame(function(){ requestAnimationFrame(function(){ m.classList.add("in"); }); }); } }); }, {rootMargin:"0px 0px -12% 0px"});
  els.forEach(function(el){ io.observe(el); });
})();

/* the underline under the key word of a page title draws once, when the title enters the screen */
(function(){
  var uls = document.querySelectorAll(".ul"); if(!uls.length) return;
  if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches){ uls.forEach(function(u){ u.classList.add("in"); }); return; }
  document.documentElement.classList.add("ul-anim");
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }); }, {rootMargin:"0px 0px -8% 0px"});
  uls.forEach(function(u){ io.observe(u); });
})();

/* the fixed elements near the bottom (journey captions, skip, link to the cases) move up while the cookie banner is open */
(function(){
  var c = document.querySelector(".cookie"); if(!c) return;
  var upd = function(){ var h = c.hidden ? 0 : c.offsetHeight + 12; document.documentElement.style.setProperty("--ckh", h + "px"); };
  upd(); addEventListener("resize", upd);
  if("MutationObserver" in window) new MutationObserver(upd).observe(c, {attributes:true, attributeFilter:["hidden","class","style"]});
})();
