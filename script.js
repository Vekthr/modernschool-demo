
const P=[
["Calculator științific","Matematică, fizică, chimie",64.99,"#c6ff3d",'<rect x="25" y="8" width="50" height="84" rx="8"/><rect x="33" y="17" width="34" height="18" rx="3"/><path d="M35 49h2M49 49h2M63 49h2M35 63h2M49 63h2M63 63h2M35 77h2M49 77h2M63 77h2"/>'],
["Stick USB 64 GB","Salvarea temelor",34.99,"#22d3ee",'<rect x="30" y="36" width="40" height="56" rx="8"/><rect x="37" y="10" width="26" height="26"/><path d="M45 20v5M55 20v5"/>'],
["Tabletă 10”","Lecții online, cărți digitale",849.99,"#ff6b9d",'<rect x="8" y="20" width="84" height="60" rx="8"/><rect x="18" y="28" width="64" height="44"/>'],
["Căști wireless","Muzică fără fire",149.99,"#ffb800",'<path d="M18 62V50a32 32 0 0 1 64 0v12"/><rect x="12" y="56" width="18" height="30" rx="8"/><rect x="70" y="56" width="18" height="30" rx="8"/>'],
["Ceas inteligent","Oră, pași, notificări",249.99,"#c6ff3d",'<rect x="25" y="27" width="50" height="46" rx="14"/><path d="M35 27l4-20h22l4 20M35 73l4 20h22l4-20M50 38v13h11"/>']
];
const $=id=>document.getElementById(id),lei=v=>v.toLocaleString("ro-RO",{minimumFractionDigits:2,maximumFractionDigits:2})+" lei";
const cart={};
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function show(){
 let a=P.map((p,i)=>[p,i]).filter(([p])=>norm(p[0]+" "+p[1]).includes(norm($("q").value)));
 const d=+$("s").value;if(d)a.sort((x,y)=>d*(x[0][2]-y[0][2]));
 $("g").innerHTML=a.map(([p,i])=>`<article style="--c:${p[3]}"><div class="pic"><svg viewBox="0 0 100 100" aria-hidden="true">${p[4]}</svg></div><h2>${p[0]}</h2><p>${p[1]}</p><div class="price">${lei(p[2])}</div><button data-add="${i}">Adaugă în coș</button></article>`).join("")||"<p>Nu am găsit nimic. Încearcă alt cuvânt.</p>";
}
function basket(){
 let n=0,t=0;
 $("l").innerHTML=Object.entries(cart).map(([i,q])=>{n+=q;t+=q*P[i][2];return `<li><span>${q} × ${P[i][0]}</span><button data-del="${i}" aria-label="Scoate o bucată">−</button></li>`}).join("");
 $("n").textContent=n;$("t").textContent=n?"Total: "+lei(t):"Coșul este gol. Adaugă un produs.";
}
document.addEventListener("click",e=>{
 const {add,del}=e.target.dataset;
 if(add!==undefined){cart[add]=(cart[add]||0)+1;basket()}
 if(del!==undefined){if(!--cart[del])delete cart[del];basket()}
});
$("go").onclick=()=>$("cos").scrollIntoView();
$("q").oninput=$("s").onchange=show;
show();basket();

function golesteCos() {
  for (const id in cart) delete cart[id];
  basket();
}