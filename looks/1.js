// The look under ?look=1: the trials on the left like channels, and a slim bar with the name of the open one. Runs as soon as the top of the page is read, not
// at its end, as the cards below are 2 MB and more.
const short = {"Ossein Cage": "OC", "Lucent Citadel": "LC", "Sanity's Edge": "SE", "Dreadsail Reef": "DSR", "Kyne's Aegis": "KA", "Rockgrove": "RG", "Sunspire": "SS", "Cloudrest": "CR", "Asylum Sanctorium": "AS",
  "The Halls of Fabrication": "HoF", "Maw of Lorkhaj": "MoL", "Sanctum Ophidia": "SO", "Hel Ra Citadel": "HRC", "Aetherian Archive": "AA"};
const arrange = () => {
  const $ = s => document.querySelector(s), nav = $("nav:not([hidden])"), header = $("header:not(.old)"), side = document.createElement("aside");
  document.title = document.title.replace("ESO trial setups", "ESO Builds"); $("meta[name=theme-color]").content = "#313338";
  const play = $(".play"), menu = $(".top .menu summary");
  if (menu) { $(".top .brand").textContent = "ESO Builds"; menu.textContent = "All trials" }
  if (play) {  // remembers the class for the trial pages, which then open with only that one
    const mine = play.querySelector(`[value="${localStorage.play ?? ""}"]`);
    if (mine) mine.checked = true;
    play.onchange = e => { localStorage.play = e.target.value };
  }
  side.className = "side";
  side.innerHTML = $(".top .brand").outerHTML.replace(/>(.*?)</, '><svg viewBox="0 0 48 34" width=48 height=34 role=img aria-label="ESO Builds" fill=currentColor><text x=-1.2 y=17 font-size=23.5 textLength=50.2 lengthAdjust=spacingAndGlyphs>ESO</text><text x=-.6 y=33 font-size=16 textLength=49 lengthAdjust=spacingAndGlyphs>Builds</text></svg><') + "<h4>Trials</h4>" + [...document.querySelectorAll(play ? "main.new h2 a" : ".top .menu a")].map(a =>
    `<a href="${a.getAttribute("href")}"${a.ariaCurrent ? ' class=here aria-current=page' : ""}><b>${short[a.textContent] ? "v" + short[a.textContent] : "#"}</b><span>${a.innerHTML}</span></a>`).join("");
  document.head.append(Object.assign(document.createElement("script"), {type: "speculationrules", textContent: '{"prefetch":[{"where":{"selector_matches":".side a"},"eagerness":"moderate"}]}'}));
  header.before(side);
  if (!nav) return;
  header.classList.add("trial");
  nav.insertAdjacentHTML("afterbegin", `<button type=button class=name title="To the first boss">${$("h1").innerHTML}<small>${$(".update")?.textContent ?? ""}</small></button>`);
  // all encounters in one row: on one line, or else on two, split where both are about as long, then in smaller letters, then on as many as it takes
  const tabs = nav.querySelector("div");
  for (const a of tabs.children) {
    const words = a.textContent.split(" "), long = k => Math.max(words.slice(0, k).join(" ").length, words.slice(k).join(" ").length), span = document.createElement("span");
    const k = words.slice(1).reduce((best, _, i) => long(i + 1) < long(best) ? i + 1 : best, 1);
    span.append(words.slice(0, k).join(" ") + " ", document.createElement("br"), words.slice(k).join(" ")); a.replaceChildren(span);
  }
  const fit = () => { if (innerWidth < 1000) { tabs.className = "two"; return }  // there they swipe sideways, so the shorter the better
    for (const way of ["", "two", "two tight", "tight wrap", "tight wrap rows"]) { tabs.className = way; if (tabs.scrollWidth <= tabs.clientWidth) break } };
  fit(); addEventListener("resize", fit);
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  nav.firstChild.onclick = () => { location.hash = nav.querySelector("a").hash; scrollTo({top: 0, behavior: still ? "auto" : "smooth"}) };
};
const top5 = () => document.querySelector("nav~main,header~script") && (watch.disconnect(), arrange(), true), watch = new MutationObserver(top5);
top5() || watch.observe(document, {childList: true, subtree: true});
// on phones the boxes of teams show only their title, and the teams on a tap. Not with the trash pulls, where the box is for choosing
const fold = () => {
  if (innerWidth <= 820) for (const h of document.querySelectorAll("section:not(#trash-pulls) .teams h3:not(:has(button))")) h.innerHTML = `<button type=button class=fold aria-expanded=false>${h.innerHTML}</button>`;
};
addEventListener("DOMContentLoaded", fold); addEventListener("resize", fold); addEventListener("hashchange", () => setTimeout(fold));
addEventListener("click", e => {
  const box = e.target.closest(".teams>div"), button = box?.querySelector(".fold");
  if (button && !e.target.closest(".list,.shown,.pages")) button.setAttribute("aria-expanded", box.classList.toggle("open"));
});
addEventListener("click", e => {  // another team's trash pulls
  const b = e.target.closest("[data-pulls]");
  if (!b) return;
  for (const x of b.parentNode.children) { x.setAttribute("aria-current", x == b); document.getElementById(x.dataset.pulls).classList.toggle("on", x == b) }
  if (innerWidth <= 820) document.getElementById(b.dataset.pulls).scrollIntoView();
});
