// Trilingual page (EN default / PT / ES): acid cloud layers + altitude probe.
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1449 — Venus Explorer</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#140d02;color:#fff7e6}
.wrap{max-width:1180px;margin:0 auto;padding:28px 18px 48px}
header{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:flex-start}
h1{font-size:clamp(30px,5vw,52px);margin:4px 0}.tag{color:#e0c48d;max-width:640px}
.kicker{color:#f59e0b;font-weight:700;letter-spacing:.14em}
.langs{display:flex;gap:8px}.langs button{border:1px solid #6b4a12;background:#241703;color:#fde68a;border-radius:999px;padding:9px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:#f59e0b;color:#2a1a02}
.grid{display:grid;grid-template-columns:minmax(300px,1.15fr) 1fr;gap:22px;margin-top:24px}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
.panel{background:rgba(36,23,3,.82);border:1px solid #6b4a12;border-radius:26px;padding:24px;backdrop-filter:blur(8px)}
.layers{position:relative;border-radius:20px;overflow:hidden}
.band{padding:13px 18px;color:#2a1a02;font-weight:750;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between}
.probe{position:absolute;right:18px;transform:translateY(-50%);background:#fff;color:#2a1a02;border-radius:999px;
padding:6px 14px;font-weight:800;box-shadow:0 4px 18px rgba(0,0,0,.45);white-space:nowrap}
.controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:18px 0 4px}
.controls label{color:#e0c48d;font-weight:650}input[type=range]{width:min(380px,78vw);accent-color:#f59e0b}
.big{font-size:46px;font-weight:800;color:#fbbf24;line-height:1}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:16px 0}
.stat{background:#1d1202;border:1px solid #6b4a12;border-radius:18px;padding:14px}.stat b{display:block;font-size:25px;color:#fcd34d}
.stat span{color:#cdb07c;font-size:13px}
.pills{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.pills button{border:1px solid #6b4a12;background:#241703;color:#fde68a;border-radius:999px;padding:8px 15px;cursor:pointer;font-weight:700}
.pills button.on{background:#f59e0b;color:#2a1a02}
ul{list-style:none;padding:0;margin:0;max-height:460px;overflow:auto}
li{display:flex;flex-wrap:wrap;gap:6px 10px;justify-content:space-between;padding:11px 4px;border-bottom:1px solid #45300d}
.meta{color:#cdb07c}.note{color:#bfa26a;font-size:14px;margin-top:16px}
.badge{display:inline-block;background:#f59e0b;color:#2a1a02;border-radius:999px;padding:3px 11px;font-size:13px;font-weight:800}
</style></head><body><div class="wrap">
<header><div><div class="kicker">ARA 1449 · 127.0.0.1:14490</div>
<h1 data-i18n="title"></h1><p class="tag" data-i18n="tagline"></p></div>
<nav class="langs"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="panel"><div class="layers" id="layers"></div>
<div class="controls"><label><span data-i18n="altitude"></span><br>
<input type="range" id="alt" min="0" max="100" step="1" value="55"></label>
<div><div class="big" id="altVal">55 km</div><span class="badge" id="earthBadge" hidden></span></div></div>
<div class="stats" id="stats"></div><p class="note" id="layerNote"></p></section>
<section class="panel"><h2 data-i18n="missionsTitle"></h2>
<div class="pills" id="types">
<button data-type="all" class="on" data-i18n="all"></button><button data-type="lander" data-i18n="lander"></button>
<button data-type="orbiter" data-i18n="orbiter"></button><button data-type="flyby" data-i18n="flyby"></button>
<button data-type="balloon" data-i18n="balloon"></button></div>
<ul id="missions"></ul><p class="note" data-i18n="limits"></p></section></div>
</div><script>
const I18N={
"en":{"title":"Venus Explorer","tagline":"Descend through the acid clouds: temperature, pressure and missions from cloud tops to the crushing surface.","altitude":"Probe altitude","missionsTitle":"Missions to Venus","all":"All","lander":"Landers","orbiter":"Orbiters","flyby":"Flybys","balloon":"Balloon","temp":"Temperature","pressure":"Pressure","layer":"Layer","acid":"Acid clouds","yes":"yes","no":"no","earthlike":"Near-Earth conditions","surface":"Surface","cloudTops":"Cloud tops 70 km","middleClouds":"Middle clouds 55 km","lowerClouds":"Lower clouds 47 km","haze":"Dense haze 30 km","ground":"Ground 0 km · 464°C","limits":"Rounded reference atmosphere (VIRA-style averages), not live measurement; values vary with latitude and local time."},
"pt":{"title":"Explorador de Vênus","tagline":"Desça pelas nuvens de ácido: temperatura, pressão e missões do topo das nuvens à superfície esmagadora.","altitude":"Altitude da sonda","missionsTitle":"Missões a Vênus","all":"Todas","lander":"Pousos","orbiter":"Orbitadores","flyby":"Sobrevoos","balloon":"Balão","temp":"Temperatura","pressure":"Pressão","layer":"Camada","acid":"Nuvens de ácido","yes":"sim","no":"não","earthlike":"Condições quase terrestres","surface":"Superfície","cloudTops":"Topo das nuvens 70 km","middleClouds":"Nuvens médias 55 km","lowerClouds":"Nuvens baixas 47 km","haze":"Névoa densa 30 km","ground":"Solo 0 km · 464°C","limits":"Atmosfera de referência arredondada (médias estilo VIRA), não medição ao vivo; valores variam com latitude e hora local."},
"es":{"title":"Explorador de Venus","tagline":"Desciende por las nubes de ácido: temperatura, presión y misiones desde las nubes hasta la superficie aplastante.","altitude":"Altitud de la sonda","missionsTitle":"Misiones a Venus","all":"Todas","lander":"Aterrizajes","orbiter":"Orbitadores","flyby":"Sobrevuelos","balloon":"Globo","temp":"Temperatura","pressure":"Presión","layer":"Capa","acid":"Nubes de ácido","yes":"sí","no":"no","earthlike":"Condiciones casi terrestres","surface":"Superficie","cloudTops":"Cima de nubes 70 km","middleClouds":"Nubes medias 55 km","lowerClouds":"Nubes bajas 47 km","haze":"Neblina densa 30 km","ground":"Suelo 0 km · 464°C","limits":"Atmósfera de referencia redondeada (promedios estilo VIRA), no medición en vivo; los valores varían con latitud y hora local."}};
let lang=localStorage.getItem("ara1449-lang")||"en"; if(!I18N[lang])lang="en";
let data=null, mtype="all";
const t=k=>I18N[lang][k]||k;
const BANDS=[["cloudTops","#fde68a",100,70],["middleClouds","#fcd34d",70,56.5],["lowerClouds","#f59e0b",56.5,47],["haze","#d97706",47,30],["ground","#92400e",30,0]];
function applyLang(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll(".langs button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 localStorage.setItem("ara1449-lang",lang); if(data)render();}
document.querySelectorAll(".langs button").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;applyLang();});
function render(){const c=data.conditions;
 const layers=document.getElementById("layers");
 layers.innerHTML=BANDS.map(([k,col])=>'<div class="band" style="background:'+col+'"><span>'+t(k)+'</span></div>').join("")
  +'<div class="probe" id="probe"></div>';
 const total=BANDS.length, probe=document.getElementById("probe");
 // probe vertical position: altitude 100 top, 0 bottom (band rows equal height approximation)
 probe.style.top=((100-c.altitude_km)/100*100)+"%";
 probe.textContent=c.altitude_km+" km · "+c.temp_c+"°C";
 document.getElementById("altVal").textContent=c.altitude_km+" km";
 const badge=document.getElementById("earthBadge");
 badge.hidden=!c.earthlike; badge.textContent=t("earthlike");
 document.getElementById("stats").innerHTML=
  [[t("temp"),c.temp_c+"°C"],[t("pressure"),c.pressure_bar+" bar"],[t("layer"),c.layer],
   [t("acid"),c.acid_clouds?t("yes"):t("no")]]
  .map(([k,v])=>'<div class="stat"><span>'+k+'</span><b>'+v+'</b></div>').join("");
 document.getElementById("layerNote").textContent=c.layer_note;
 document.getElementById("missions").innerHTML=data.missions.map(m=>
  '<li><span><b>'+m.name+'</b> <span class="meta">'+m.agency+' · '+m.type+'</span></span>'+
  '<span class="meta">'+m.year+' — '+m.note+'</span></li>').join("");}
async function load(){const alt=+document.getElementById("alt").value;
 const r=await fetch("/api/explore",{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({altitude_km:alt,mission_type:mtype})});
 data=await r.json();render();}
document.getElementById("alt").oninput=load;
document.querySelectorAll("#types button").forEach(b=>b.onclick=()=>{mtype=b.dataset.type;
 document.querySelectorAll("#types button").forEach(x=>x.classList.toggle("on",x===b));load();});
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;applyLang();});
applyLang();
</script></body></html>
`;
