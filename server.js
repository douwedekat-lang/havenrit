
<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><title>Havenrit</title>
<meta name="claude:search" content="Havenrit is een 3D rijgame in een open stad bij zonsondergang. Je rijdt door de stad tussen verkeer en voetgangers en speelt een heistmissie: geld verdienen, een bank overvallen, de politie met sterren ontwijken, een sleutel kopen en een garage openen. Tik op de minimap voor een grote kaart. Low-poly look, speelbaar met toetsenbord of aanraakknoppen. Lijkt op open-wereld rijgames.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="stylesheet" href="https://googleapis.com">
<style>
:root{--ink:#fff4e6;--panel:rgba(34,18,46,.8);--hot:#ff5d73;--gold:#ffc83d;color-scheme:dark}
*{box-sizing:border-box}
html,body{height:100%;margin:0;background:#2a1838;overflow:hidden;font-family:'Bricolage Grotesque',system-ui,sans-serif;color:var(--ink);touch-action:none;user-select:none;-webkit-user-select:none}
#c{position:fixed;inset:0;width:100%;height:100%;display:block}
.hud{position:fixed;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 0;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none}
.col{display:flex;gap:8px;flex-wrap:wrap}
.st{background:var(--panel);padding:8px 14px;border-radius:10px;font-weight:800;font-size:24px;line-height:1;min-width:84px}
.st small{display:block;font-weight:500;font-size:12px;opacity:.75;margin-bottom:4px}
#map{width:120px;height:120px;border-radius:50%;background:var(--panel);border:2px solid rgba(255,244,230,.25);pointer-events:auto;cursor:pointer}
#bmw{position:fixed;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(30,14,40,.82);z-index:3;gap:10px;padding:10px;cursor:pointer}
#bm{width:min(88vmin,760px);height:min(88vmin,760px);border-radius:16px;border:2px solid rgba(255,244,230,.25)}
#bmw p{margin:0;font-weight:800;text-align:center}
#bm{cursor:crosshair}
#bt{font:inherit;font-weight:800;font-size:16px;background:var(--gold);color:#2a1838;border:0;border-radius:10px;padding:8px 16px;cursor:pointer}
#rc{display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);background:var(--panel);padding:8px 16px;border-radius:10px;font-weight:800;font-size:20px;pointer-events:none;white-space:nowrap}
#sb{position:fixed;right:66px;top:calc(env(safe-area-inset-top,0px) + 140px);font-size:20px;background:var(--panel);border:0;border-radius:10px;padding:6px 10px;color:var(--ink);cursor:pointer}
#rd{display:none;position:fixed;right:14px;top:calc(env(safe-area-inset-top,0px) + 186px);align-items:center;gap:6px;background:var(--panel);border-radius:10px;padding:4px 6px;font-weight:800;font-size:13px}
#rd button{font:inherit;background:transparent;border:0;color:var(--ink);font-size:18px;cursor:pointer;padding:4px 6px}
#rn{cursor:pointer;max-width:130px;line-height:1.15}
#rm{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:3;background:rgba(30,14,40,.5)}
#rm .g{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(86vw,460px)}
#rm .r{background:var(--panel);border:3px solid rgba(255,244,230,.25);border-radius:16px;padding:22px 12px;text-align:center;font-weight:800;font-size:20px;cursor:pointer}
#rm .r small{display:block;font-weight:500;font-size:13px;opacity:.8;margin-top:4px}
#rm .r.on{border-color:var(--gold);background:rgba(255,200,61,.25)}
.bot{position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);pointer-events:none}
.bar{display:none;width:150px;height:8px;border-radius:4px;background:rgba(255,255,255,.2);margin-top:6px;overflow:hidden}
#dm{height:100%;width:0;background:var(--hot)}
#toast{position:fixed;top:30%;left:0;right:0;text-align:center;font-weight:800;font-size:34px;color:var(--gold);opacity:0;transition:opacity .4s;pointer-events:none}
#ov{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(30,14,40,.55);padding:20px}
.pn{background:var(--panel);border-radius:16px;padding:28px 30px;max-width:420px;text-align:left;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow:auto;touch-action:pan-y}
.pn h1{margin:0 0 6px;font-size:54px;line-height:1;font-weight:800;letter-spacing:-1px}
.pn p{margin:8px 0;line-height:1.45;font-weight:500}
.pn button{margin-top:14px;font:inherit;font-weight:800;font-size:20px;background:var(--gold);color:#2a1838;border:0;border-radius:10px;padding:12px 26px;cursor:pointer}
.pn button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.tc{display:none;position:fixed;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);gap:10px}
.tc b{width:62px;height:62px;border-radius:50%;background:var(--panel);display:flex;align-items:center;justify-content:center;font-size:28px;border:2px solid rgba(255,244,230,.3)}
#tl{left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 70px)}
#tr{right:14px}
@media (pointer:coarse){.tc{display:flex}.bot{bottom:calc(env(safe-area-inset-bottom,0px) + 170px)}}
.mis{position:fixed;top:calc(env(safe-area-inset-top,0px) + 78px);left:14px;background:var(--panel);padding:8px 14px;border-radius:10px;font-weight:500;font-size:15px;max-width:60vw;pointer-events:none;display:none}
.pn input{font:inherit;font-weight:800;font-size:20px;width:100%;margin-top:10px;padding:10px 14px;border-radius:10px;border:2px solid rgba(255,244,230,.3);background:rgba(0,0,0,.3);color:var(--ink);letter-spacing:2px}
.pn input:focus-visible{outline:3px solid var(--gold)}
#er{color:var(--hot);font-weight:800;margin:6px 0 0;min-height:1em}
@media (max-height:520px){.pn{padding:14px 18px}.pn h1{font-size:34px}.pn p{margin:4px 0;font-size:14px;line-height:1.3}.pn button{margin-top:8px;padding:8px 16px;font-size:16px}}
#note{display:none;margin:12px 0;padding:14px 18px;background:#fff3b0;color:#3a2a10;transform:rotate(-2deg);font-weight:800;font-size:38px;text-align:center;letter-spacing:6px;border-radius:4px;box-shadow:0 4px 12px rgba(0,0,0,.4)}
#md{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(30,14,40,.6);padding:20px;z-index:4}
#mb button{margin:10px 8px 0 0}
#mu{position:fixed;right:14px;top:calc(env(safe-area-inset-top,0px) + 140px);font-size:20px;background:var(--panel);border:0;border-radius:10px;padding:6px 10px;color:var(--ink);cursor:pointer}
#hn{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);text-align:center;font-weight:800;font-size:18px;text-shadow:0 2px 6px #000;pointer-events:none}
#cr{display:none;position:fixed;inset:0;background:#120a1c;z-index:5;overflow:hidden;text-align:center;cursor:pointer}
#cs{position:absolute;left:0;right:0;top:100%;animation:crl 18s linear forwards}
@keyframes crl{to{transform:translateY(calc(-100% - 100vh))}}
#cs h1{font-size:64px;margin:0 0 80px}#cs h2{font-size:48px;margin:0 0 60px;color:var(--gold)}#cs p{font-size:20px;margin:0 0 12px;opacity:.8}
</style></head><body>
<canvas id="c"></canvas>
<div class="hud"><div class="col"><div class="st"><small>Geld</small><span id="tm">€0</span></div><div class="st"><small>Stap</small><span id="sc">0</span></div><div class="st"><small>Politie</small><span id="wn">☆☆☆</span></div></div><canvas id="map" width="120" height="120" title="Tik voor grote kaart"></canvas></div>
<div class="bot"><div class="st"><small>Snelheid</small><span id="sp">0</span> km/h</div><div class="bar"><div id="dm"></div></div></div>
<div id="toast"></div><div id="ms" class="mis"></div><div id="hn"></div><button id="mu" aria-label="Geluid">🔊</button><button id="sb" aria-label="Instellingen">⚙️</button>
<div id="bmw"><canvas id="bm" width="760" height="760"></canvas><button id="bt">Naar de racebaan</button><p>Tik op de kaart om een route te zetten (nog een keer tikken wist hem). Tik ernaast of druk op Esc om te sluiten.</p></div><div id="rc"></div>
<div id="rd"><button id="rp" aria-label="Opnieuw">⏮</button><span id="rn">Radio 1</span><button id="rx" aria-label="Volgende">⏭</button></div>
<div id="rm"><div class="g"><div class="r" data-r="0">Radio 1<small>Synthwave</small></div><div class="r" data-r="1">Radio 2<small>Hardcore</small></div><div class="r" data-r="2">Radio 3<small>Ponk</small></div><div class="r" data-r="3">Radio 4<small>Dadrock</small></div></div></div>
<div id="md"><div class="pn"><h1 id="mt" style="font-size:30px"></h1><p id="mx"></p><input id="mi" inputmode="numeric" autocomplete="off" style="display:none"><div id="mb"></div></div></div>
<div id="cr"><div id="cs"><h1>Havenrit</h1><p>Gemaakt door</p><h2>Leon</h2><p>Met hulp van</p><h2>Claude</h2><p>De code was 3188</p><p>Bedankt voor het spelen!</p></div></div>
<div class="tc" id="tl"><b data-k="left">◀</b><b data-k="right">▶</b></div>
<div class="tc" id="tr"><b data-b="1" style="font-size:14px">BOM</b><b data-e="1">E</b><b data-k="br" style="font-size:14px">DRIFT</b><b data-k="down">▼</b><b data-k="up">▲</b></div>
<div id="ov"><div class="pn"><h1 id="ti">Havenrit</h1><p id="tx">Missie Sleutelspel: de garage zit op slot. Verdien €500, koop een geweer, overval de bank, ontsnap aan de politie, koop een sleutel en zoek de code in de garage.</p><div id="note"></div><p>Pijltjes of WASD sturen, spatie drift (te voet: schieten). E is uitstappen, instappen en deuren. M zet geluid uit. Houd R ingedrukt en kies met je muis een radiozender. B plakt een sticky bomb. Tik op de minimap voor een grote kaart en klik daarop om een route te zetten. Op je telefoon gebruik je de knoppen.</p><input id="cd" placeholder="Voer code in" inputmode="numeric" autocomplete="off"><p id="er"></p><button id="go">Start</button><button id="fr" style="display:none;margin-left:10px">Verder spelen</button></div></div>
<script src="https://cloudflare.com"></script>
<script>
