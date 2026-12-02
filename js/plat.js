(function(){
var P=[{"id": "automatica", "nome": "Automáticabet", "curto": "Automática", "cor": "#3b82f6", "pagina": "automaticadashboard.html"}, {"id": "goath", "nome": "Goathbet", "curto": "Goathbet", "cor": "#ef4444", "pagina": "dashboardgoath.html"}],cur=window.AP_PLAT,plat=P[0],i;
for(i=0;i<P.length;i++)if(P[i].id===cur)plat=P[i];
var g="history";try{if(localStorage.getItem("ap_graf__"+plat.id)==="aviator2")g="aviator2";}catch(e){}
window.AP={plat:plat,graf:g};
function ui(){
document.documentElement.style.setProperty("--ap-c",plat.cor);
var c=document.getElementById("ap-chip");if(c)c.textContent=plat.nome+" · G"+(g==="aviator2"?2:1);
var s=document.createElement("style");
s.textContent="#ap-dock{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:rgba(7,12,28,.82);border:1px solid rgba(148,163,184,.22);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 8px 28px rgba(0,0,0,.5);font:600 12px/1 system-ui,-apple-system,'Segoe UI',sans-serif;color:#cbd5e1;white-space:nowrap}"+
"#ap-dock a,#ap-dock button{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;cursor:pointer;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent}"+
"#ap-dock svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"+
"#ap-dock .sep{width:1px;height:18px;margin:0 4px;background:rgba(148,163,184,.28)}#ap-dock .lbl{display:flex;align-items:center;gap:6px;padding:0 6px 0 4px;color:#94a3b8}"+
"#ap-dock button{width:32px;padding:0;font-size:13px}#ap-dock .on{background:var(--ap-c);color:#fff;box-shadow:0 0 14px -2px var(--ap-c);cursor:default;pointer-events:none}"+
"#ap-modal{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,.72);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);font-family:system-ui,-apple-system,'Segoe UI',sans-serif}"+
"#ap-modal .ap-card{width:min(86vw,330px);padding:20px;border-radius:18px;background:#0b1220;border:1px solid rgba(148,163,184,.22);color:#e2e8f0;box-shadow:0 20px 50px rgba(0,0,0,.6)}#ap-modal h3{margin:0 0 6px;font-size:17px}#ap-modal p{margin:0 0 16px;font-size:13px;line-height:1.45;color:#94a3b8}"+
"#ap-modal .ap-act{display:flex;gap:10px}#ap-modal .ap-act button{flex:1;padding:11px 0;border-radius:11px;border:1px solid rgba(148,163,184,.3);background:transparent;color:#e2e8f0;font:600 14px system-ui,sans-serif;cursor:pointer}#ap-modal .ap-act button.pri{background:var(--ap-c);border-color:var(--ap-c);color:#fff}";
document.head.appendChild(s);
var d=document.createElement("div");d.id="ap-dock";var h="";
P.forEach(function(x){h+='<a href="'+x.pagina+'"'+(x.id===plat.id?' class="on"':'')+'>'+x.curto+'</a>';});
h+='<span class="sep"></span><span class="lbl"><svg viewBox="0 0 24 24"><path d="M5 20v-8M12 20V5M19 20v-5"/></svg>Gráfico</span><button data-g="history" aria-label="Gráfico 1">1</button><button data-g="aviator2" aria-label="Gráfico 2">2</button>';
d.innerHTML=h;document.body.appendChild(d);document.body.style.paddingBottom="64px";
d.querySelector('[data-g="'+g+'"]').className="on";
function go(n){try{localStorage.setItem("ap_graf__"+plat.id,n);}catch(e){}location.reload();}
[].forEach.call(d.querySelectorAll("[data-g]"),function(b){b.onclick=function(){
var n=b.getAttribute("data-g");if(n===g)return;
var m=document.createElement("div");m.id="ap-modal";
m.innerHTML='<div class="ap-card"><h3>Trocar para o Gráfico '+(n==="aviator2"?"2":"1")+'?</h3><p>Os dados passam a vir de “'+n+'” e a página será recarregada.</p><div class="ap-act"><button data-x="0">Cancelar</button><button data-x="1" class="pri">Trocar</button></div></div>';
document.body.appendChild(m);
m.onclick=function(e){var x=e.target.getAttribute&&e.target.getAttribute("data-x");if(x==="1")go(n);else if(x==="0"||e.target===m)m.remove();};};});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ui);else ui();
})();
