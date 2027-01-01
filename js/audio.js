// العشري: شريط التلاوة، بيظهر طول ما فيه صوت شغال، فيه إيقاف مؤقت وتشغيل وإيقاف نهائي
let nowLabel = "";
function setNow(label) { nowLabel = label; auDraw(); }
function auStop() {
  const P = $("player"); P.pause(); P.removeAttribute("src"); P.load();
  if (typeof playing !== "undefined") playing = null;
  nowLabel = ""; auDraw();
}
function auToggle() {
  const P = $("player");
  if (P.paused) P.play().catch(() => toast(tt("الصوت مش راضي يشتغل، جرّب تاني", "Audio won't play, try again")));
  else P.pause();
}
function auDraw() {
  const P = $("player"), bar = $("aubar"), on = !!nowLabel && !!P.getAttribute("src");
  bar.hidden = !on; document.body.classList.toggle("au-on", on);
  if (!on) return;
  $("auT").textContent = nowLabel;
  const paused = P.paused;
  $("auP").setAttribute("aria-label", paused ? tt("شغّل", "Play") : tt("إيقاف مؤقت", "Pause"));
  $("auP").innerHTML = paused ? '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>' : '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  $("auS").setAttribute("aria-label", tt("وقّف الصوت", "Stop audio"));
  $("auS").title = $("auS").getAttribute("aria-label"); $("auP").title = $("auP").getAttribute("aria-label");
}
{
  const P = $("player");
  ["play", "playing", "pause", "emptied"].forEach((ev) => P.addEventListener(ev, auDraw));
  // لما تلاوة آية واحدة تخلص من غير ما تكمّل، الشريط يختفي
  P.addEventListener("ended", () => setTimeout(() => { if (P.ended) { nowLabel = ""; auDraw(); } }, 50));
  P.addEventListener("error", () => { nowLabel = ""; auDraw(); });
  $("auP").onclick = auToggle;
  $("auS").onclick = auStop;
}
