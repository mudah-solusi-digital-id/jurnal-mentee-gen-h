/* Alat bersama: gambar mawar 12 kelopak, isi kartu, penyimpanan, dialog ayat */
(function(){
"use strict";
const W={tanah:["#AD4636","#FEF0E8","#F9C3A4"],sage:["#27745A","#E5F6EE","#A5DEC5"],bata:["#B0405A","#FDE9ED","#F8B5C1"],emas:["#835F06","#FEF6DD","#F9DC85"],rose:["#A93F7B","#FCE9F3","#F3B4D6"],toska:["#1F6A93","#E5F3FC","#A3D5F0"],senja:["#674DAB","#F0EBFC","#C7B8F0"],lumut:["#526B1E","#F1F7E1","#C9DE97"]};
const SURAH={1:"Al-Fatihah",2:"Al-Baqarah",3:"Ali Imran",4:"An-Nisa'",6:"Al-An'am",9:"At-Taubah",12:"Yusuf",14:"Ibrahim",15:"Al-Hijr",17:"Al-Isra'",19:"Maryam",20:"Thaha",22:"Al-Hajj",25:"Al-Furqan",35:"Fathir",39:"Az-Zumar",49:"Al-Hujurat",51:"Az-Zariyat",58:"Al-Mujadilah",73:"Al-Muzzammil",83:"Al-Muthaffifin",98:"Al-Bayyinah",103:"Al-'Asr",112:"Al-Ikhlas",113:"Al-Falaq",114:"An-Naas"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const materi=GH.materi;
const byId=id=>materi.find(m=>m.id===id);
/* 12 pertemuan berurutan */
/* t.t: j judul, f kartu, r susunan 90 menit; t.m materi, atau penanda kalau pekan tanpa materi (khusus) */
const PK=GH.pekan,urutM=id=>PK.findIndex(p=>p.m===id);materi.sort((a,b)=>urutM(a.id)-urutM(b.id));
const temu=PK.map((p,i)=>{const m=p.m?byId(p.m):{id:p.id,warna:p.khusus,judul:p.inti,pendek:p.inti,khusus:true};return {kode:(p.m||p.id)+"-"+(p.ke||1),no:i+1,m,p,ke:p.ke||1,dari:p.m?PK.filter(x=>x.m===p.m).length:1,t:{j:p.judul,f:p.f||""}}});
const bulan=no=>Math.ceil(no/4);
const qs=k=>{const [s,a]=k.split(":");return "QS. "+(SURAH[s]||s)+": "+a};
/* Tanda nomor ayat seperti di mushaf: bunga delapan sisi dengan angka Arab */
const angkaArab=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const nomorAyat=n=>{const a=String(n).length;return `<svg class="no-ayat" viewBox="0 0 48 48" role="img" aria-label="ayat ${n}">${[0,45,90,135,180,225,270,315].map(r=>`<path d="M24 1.500c3.200 2.600 5 5 5 8.500h-10c0-3.500 1.800-5.900 5-8.500z" fill="currentColor" opacity=".45" transform="rotate(${r} 24 24)"/>`).join("")}<circle cx="24" cy="24" r="17.500" fill="#fff" stroke="currentColor" stroke-width="1.800"/><text x="24" y="${a>2?30.5:32}" text-anchor="middle" direction="ltr" font-family="Amiri,serif" font-weight="700" font-size="${a>2?18:a>1?23:28}" fill="currentColor">${angkaArab(n)}</text></svg>`};
/* Nomor menempel di kata terakhir. Kalau ayat hanya dikutip awalnya, diberi titik-titik sebelum nomor */
const bernomor=(teks,k,putus)=>{const w=teks.split(" "),z=w.pop();return `${w.join(" ")} <span class="akhir-ayat">${z}${putus?" …":""}\u00A0${nomorAyat(k.split(":")[1])}</span>`};
const potong=o=>{const semua=GH.ayat[o.k][0].split(/\s+/);let w=semua;const putus=!!o.w&&semua.slice(o.w[0],o.w[1]).length>0&&o.w[1]!=null&&o.w[1]<semua.length;if(o.w)w=w.slice(o.w[0],o.w[1]);const tanda=/^[\u06D6-\u06ED]+$/;while(o.w&&w.length&&tanda.test(w[0]))w.shift();while(o.w&&w.length&&tanda.test(w[w.length-1]))w.pop();return bernomor(w.filter(x=>x!=="\u06DE").join(" "),o.k,putus)};
const ayat=(o,kelas="")=>`<figure class="ayat ${kelas}"><p class="ar" lang="ar" dir="rtl">${potong(o)}</p><figcaption><span>${o.id||GH.ayat[o.k][1]}</span><cite>${qs(o.k)}</cite></figcaption></figure>`;
const rujuk=(x,cetak)=>x.replace(/\[\[(\d+:\d+(?:-\d+)?)\]\]/g,(_,k)=>cetak?`<span class="ruj">(${qs(k)})</span>`:`<button type="button" class="ruj" data-ayat="${k}">${qs(k)}</button>`);
/* Isi kartu. cetak=true: semua terbuka, tanpa tombol */
function blok(b,cetak,kunci){
 const r=x=>rujuk(x,cetak);
 switch(b.t){
 case"p":return `<p>${r(b.x)}</p>`;
 case"ayat":return ayat(b);
 case"hadis":return `<figure class="hadis"><span class="cap">${b.label||"Hadis"}</span>${b.ar?`<p class="ar" lang="ar" dir="rtl">${b.ar}</p>`:""}<figcaption><span>${r(b.x)}</span>${b.s?`<cite>${b.s}</cite>`:""}</figcaption></figure>`;
 case"poin":return `<ul class="poin">${b.x.map(i=>`<li>${r(i)}</li>`).join("")}</ul>`;
 case"urut":return `<ol class="urut">${b.x.map(i=>`<li><b>${i[0]}</b>${i[1]?`<span>${r(i[1])}</span>`:""}</li>`).join("")}</ol>`;
 case"banding":return `<table class="banding"><thead><tr><th scope="col">${b.kiri}</th><th scope="col">${b.kanan}</th></tr></thead><tbody>${b.x.map(i=>`<tr><td>${r(i[0])}</td><td>${r(i[1])}</td></tr>`).join("")}</tbody></table>`;
 case"kisah":return `<div class="kisah"><b>${b.j}</b><p>${r(b.x)}</p><cite>${b.s}</cite></div>`;
 case"catat":return `<p class="catat">${r(b.x)}</p>`;
 case"pilih":return cetak?b.x.map(i=>`<div class="pilihan"><b>Saat ${i[0].toLowerCase()}</b>${ayat(i[1])}</div>`).join(""):`<div class="pilih" data-pilih><div class="pil" role="group" aria-label="Pilih keadaan">${b.x.map((i,n)=>`<button type="button" aria-pressed="false" data-n="${n}">${i[0]}</button>`).join("")}</div>${b.x.map((i,n)=>`<div hidden data-isi="${n}">${ayat(i[1])}</div>`).join("")}</div>`;
 case"dialog":return `<div class="dialog-ayat">${b.x.map(i=>{const a=i[0].map(k=>potong({k})).join(" ");const j=`<span class="ar" lang="ar" dir="rtl">${i[1]}</span><span>“${i[2]}”</span>`;return cetak?`<div class="tanya-jawab"><p class="ar" lang="ar" dir="rtl">${a}</p><div class="jawab">${j}</div></div>`:`<div class="tanya-jawab"><button type="button" aria-expanded="false" data-buka><span class="ar" lang="ar" dir="rtl">${a}</span><small>Lihat jawaban Allah</small></button><div class="jawab" hidden>${j}</div></div>`}).join("")}<cite>${b.s}</cite></div>`;
 case"skala":return cetak?`<div class="skala-cetak"><p>${b.x}</p><div><span>${b.a}</span>${Array.from({length:10},(_,i)=>`<i>${i+1}</i>`).join("")}<span>${b.z}</span></div></div>`:`<div class="skala"><label for="sk">${b.x}</label><input id="sk" type="range" min="1" max="10" data-isi-kunci="${kunci}.skala"><div><span>${b.a}</span><span>${b.z}</span></div></div>`;
 }return""}
const kartu=(m,k,cetak)=>k.b.map(b=>blok(b,cetak,m.id)).join("");
/* Mawar 12 kelopak: satu kelopak untuk tiap pertemuan */
function mawar(selesai,{tautan,teks="",aktif}={}){
 let s="";
 temu.forEach((p,i)=>{const on=selesai.has(p.kode),[t,l,m]=W[p.m.warna];
  const isi=`<title>Pekan ${p.no}: ${p.m.pendek}${on?" (sudah)":""}</title><path d="M0-36C-17-50-20-84 0-97 20-84 17-50 0-36Z" fill="${on?m:l}" stroke="${aktif===p.kode?t:m}" stroke-width="${aktif===p.kode?2.2:1.2}" ${on||aktif===p.kode?"":'stroke-dasharray="3 3"'}/>${on?`<path d="M-5.500-70l4 4 7-8" fill="none" stroke="${t}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`:""}`;
  const g=`<g transform="rotate(${i*30})">${isi}</g>`;
  s+=tautan?`<a href="${tautan(p)}" aria-label="Pekan ${p.no}: ${esc(p.m.pendek)}${on?", sudah":""}">${g}</a>`:g});
 if(teks!=="")s+=`<text x="0" y="5" text-anchor="middle" class="mw-a">${teks}</text><text x="0" y="17" text-anchor="middle" class="mw-b">dari 12</text>`;
 return `<svg class="mawar" viewBox="-102 -102 204 204" role="${tautan?"group":"img"}" aria-label="Bunga 12 kelopak, ${selesai.size} pekan selesai">${s}</svg>`}
/* Simpanan di perangkat */
function simpanan(kunci,awal){
 let d;try{d=JSON.parse(localStorage.getItem(kunci))}catch{}
 d=Object.assign(awal(),d||{});let t,dengar=()=>{};
 const tulis=()=>{clearTimeout(t);t=0;try{localStorage.setItem(kunci,JSON.stringify(d));dengar(true)}catch{dengar(false)}};
 const o={get d(){return d},simpan(){clearTimeout(t);t=setTimeout(tulis,250)},langsung:tulis,saat(f){dengar=f},
  ganti(x){d=Object.assign(awal(),x);tulis()},hapus(){d=awal();tulis()}};
 addEventListener("pagehide",()=>t&&tulis());document.addEventListener("visibilitychange",()=>document.hidden&&t&&tulis());
 return o}
const unduh=(nama,isi,tipe)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([isi],{type:tipe}));a.download=nama;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
const kabar=x=>{let e=document.getElementById("kabar");if(!e){e=document.createElement("div");e.id="kabar";e.setAttribute("role","status");document.body.append(e)}e.textContent=x;e.classList.add("ada");clearTimeout(kabar.t);kabar.t=setTimeout(()=>e.classList.remove("ada"),2600)};
const salin=async x=>{try{await navigator.clipboard.writeText(x)}catch{const t=document.createElement("textarea");t.value=x;document.body.append(t);t.select();document.execCommand("copy");t.remove()}};
const tgl=x=>{if(!x)return"";const d=new Date(x+(x.length===10?"T00:00":""));return isNaN(d)?"":d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const hariIni=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
/* Klik yang berlaku di semua halaman */
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-ayat]");
 if(a){let [s,n]=a.dataset.ayat.split(":"),[x,y]=n.split("-").map(Number);let d=document.getElementById("dlg-ayat");
  if(!d){d=document.createElement("dialog");d.id="dlg-ayat";document.body.append(d);d.addEventListener("click",v=>{if(v.target===d||v.target.closest("[data-tutup]"))d.close()})}
  let h="";for(let i=x;i<=(y||x);i++)h+=ayat({k:s+":"+i});d.innerHTML=`<div>${h}<button type="button" class="tbl" data-tutup>Tutup</button></div>`;d.showModal();d.scrollTop=0;return}
 const b=e.target.closest("[data-buka]");
 if(b){const j=b.nextElementSibling,buka=j.hidden;j.hidden=!buka;b.setAttribute("aria-expanded",buka);b.querySelector("small").textContent=buka?"Tutup jawaban":"Lihat jawaban Allah";return}
 const p=e.target.closest("[data-pilih] button[data-n]");
 if(p){const w=p.closest("[data-pilih]");w.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===p));w.querySelectorAll("[data-isi]").forEach(x=>x.hidden=x.dataset.isi!==p.dataset.n)}
});
/* kotak isian ikut memanjang */
const tinggi=t=>{if(t.classList.contains("tulis"))return;t.style.height="auto";t.style.height=t.scrollHeight+2+"px"};
document.addEventListener("input",e=>{if(e.target.tagName==="TEXTAREA")tinggi(e.target)});
const doaMajelis={ar:"سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",x:"Maha Suci Engkau ya Allah dan segala puji bagi-Mu. Aku bersaksi bahwa tidak ada tuhan selain Engkau. Aku memohon ampunan-Mu dan bertaubat kepada-Mu."};
const utuh=s=>s.replace(/[A-Za-z']+-[A-Za-z']+/g,'<span class="nb">$&</span>');
/* Popup di tengah layar. Hasil: false kalau batal, true atau isi formulir kalau setuju, "lain" untuk tombol tambahan */
const popup=({ikon="awas",judul,isi="",ya="Oke",batal="",bahaya=false,lain="",isian=[]})=>new Promise(ok=>{
 const d=document.createElement("dialog"),asal=document.activeElement;d.className="popup"+(bahaya?" bahaya":"");d.setAttribute("aria-labelledby","pp-j");if(isi)d.setAttribute("aria-describedby","pp-i");
 d.innerHTML=`<form><div class="pp-g">${GB.ikon(ikon)}</div><h2 id="pp-j">${esc(judul)}</h2>${isi?`<p id="pp-i">${isi}</p>`:""}${isian.map(x=>`<div class="isian"><label for="pp-${x[0]}">${x[1]}</label><input id="pp-${x[0]}" name="${x[0]}" value="${esc(x[2])}" autocomplete="off" ${x[3]?"required":""}></div>`).join("")}<div class="pp-t">${lain?`<button type="button" class="tbl utama" data-pp="lain">${lain}</button>`:""}<button class="tbl ${bahaya?"merah":"utama"}">${ya}</button>${batal?`<button type="button" class="tbl" data-pp="batal">${batal}</button>`:""}</div></form>`;
 let usai=false;const tutup=v=>{if(usai)return;usai=true;if(d.open)d.close();d.remove();if(asal?.isConnected)asal.focus({preventScroll:true});ok(v)};
 d.addEventListener("click",e=>{const b=e.target.closest("[data-pp]");if(b)tutup(b.dataset.pp==="lain"?"lain":false);else if(e.target===d&&!isian.length)tutup(false)});
 d.querySelector("form").addEventListener("submit",e=>{e.preventDefault();tutup(isian.length?Object.fromEntries(new FormData(e.target)):true)});
 d.addEventListener("close",()=>tutup(false));
 document.body.append(d);d.showModal();(d.querySelector("input")||d.querySelector("[data-pp=lain]")||d.querySelector("[data-pp=batal]")||d.querySelector("button")).focus({preventScroll:true})});
window.A={popup,utuh,W,esc,materi,byId,temu,bulan,qs,ayat,blok,kartu,rujuk,mawar,simpanan,unduh,kabar,salin,tgl,hariIni,tinggi,doaMajelis,gaya:m=>`--w:${W[m.warna][0]};--wm:${W[m.warna][1]};--wt:${W[m.warna][2]}`};
})();
