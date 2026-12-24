(function(){
"use strict";
const {esc,materi,byId,temu,bulan,kartu,mawar,kabar}=A;
const S=A.simpanan("genh.mentee.v1",()=>({profil:{},hadir:{},kartu:{},selesai:{},isi:{},cek:{},tantang:{},pekan:{},awal:{},habit:{}}));
const J=GH.jurnal;
const app=document.getElementById("isi"),$=(s,e=document)=>e.querySelector(s);
S.saat(ok=>{const e=$("#simpan");e.textContent=ok?"Tersimpan":"Gagal menyimpan. Memori perangkat penuh atau mode penyamaran.";e.classList.toggle("gagal",!ok);if(ok&&!S.ketik)return;S.ketik=false;e.classList.add("ada");clearTimeout(S.t);if(ok)S.t=setTimeout(()=>e.classList.remove("ada"),1400)});
const hadir=()=>new Set(temu.filter(t=>S.d.hadir[t.kode]).map(t=>t.kode));
const berikut=()=>temu.find(t=>!S.d.hadir[t.kode]);
const semuaTab=[["baca","Baca"],["jurnal","Jurnal"],["peta","Peta"],["diskusi","Diskusi"],["tantangan","Tantangan"]];
const tab=m=>semuaTab.filter(t=>t[0]==="baca"||(t[0]==="jurnal"?m.lembar:m[t[0]]));
const HR=[1,2,3,4,5,6,7];
const area=(k,l,ket="",baris=3)=>`<div class="isian"><label for="${k}">${l}</label>${ket?`<small>${ket}</small>`:""}<textarea id="${k}" data-isi-kunci="${k}" rows="${baris}" placeholder="Tulis di sini">${esc(S.d.isi[k]||"")}</textarea></div>`;
const hitung=m=>{const t=S.d.tantang[m.id]||{};return m.tantangan.harian?Object.keys(t).length:new Set(Object.keys(t).map(k=>k.split("-")[1])).size};
const isiAda=(m,j)=>Object.keys(S.d.isi).some(k=>k.startsWith(m.id+"."+j)&&S.d.isi[k].trim());
const status=m=>({baca:!!S.d.selesai[m.id],jurnal:isiAda(m,"lembar"),diskusi:isiAda(m,"diskusi"),peta:isiAda(m,"peta"),tantangan:hitung(m)>=7});
const daftarTemu=m=>temu.filter(t=>t.m===m);
/* materi yang semua pertemuannya sudah dihadiri */
const tuntas=()=>materi.filter(m=>daftarTemu(m).every(t=>S.d.hadir[t.kode]));
const ingat=()=>{const x=tuntas();return x.length>(S.d.disimpan||0)?`<section class="ingat"><p><b>${x.length===1?x[0].pendek+" selesai.":x.length+" materi sudah selesai."}</b> Simpan jurnalmu dulu, yuk.</p><div class="aksi"><a class="tbl utama" href="#/lainnya">Simpan jurnalku</a><button class="tautan" data-a="nanti">Nanti saja</button></div></section>`:""};
const statusP=t=>{const n=t.no,p=S.d.pekan[n]||{},ada=k=>!!(S.d.isi[`pekan.${n}.${k}`]||"").trim();return [!!S.d.hadir[t.kode],ada("ambil"),p.misi===1,ada("syukur")]};
const sapaan=()=>(S.d.profil.panggilan||S.d.profil.nama||"").trim().split(" ")[0];
function beranda(){
 const h=hadir(),n=berikut(),nama=sapaan(),m=n?.m;let bl=0;
 return `<section class="hero" ${m?`style="${A.gaya(m)}"`:""}><div class="hero-t"><span class="hero-i">${GB.ikon(m?m.id:"bunga","apung a1")}</span><p class="salam">Assalamu'alaikum${nama?", "+esc(nama):""}</p>
 ${m?`<h1>${n.p.judul}</h1><p class="hook">${m.hook||n.p.misi}</p><div class="aksi"><a class="tbl utama" href="#/pekan/${n.no}">Buka pekan ${n.no}</a><span>dari 12 pekan</span></div>`:`<h1>Dua belas kelopakmu lengkap</h1><p class="hook">Semua materi tetap bisa kamu buka lagi kapan saja.</p><div class="aksi"><a class="tbl utama" href="#/lainnya">Cetak jurnalku</a></div>`}
 ${nama?"":`<p class="kecil"><a href="#/lainnya">Isi namamu dulu</a> supaya jurnal ini jadi milikmu.</p>`}</div>
 <div class="hero-m">${mawar(h,{tautan:t=>"#/pekan/"+t.no,teks:h.size,aktif:n?.kode})}<p>Satu kelopak terisi tiap kamu hadir</p></div></section>
 ${ingat()}<section class="daftar">${temu.map(t=>{const b=bulan(t.no),st=statusP(t);
 return (b!==bl?`<h2>Bulan ${bl=b}</h2>`:"")+`<a class="baris" href="#/pekan/${t.no}" style="${A.gaya(t.m)}"><span class="ik">${GB.ikon(t.m.id)}</span><span class="bj"><em>Pekan ${t.no}</em><b>${t.p.judul}</b><small>${t.p.inti}</small></span><span class="maju" role="img" aria-label="${st.filter(Boolean).length} dari 4 bagian selesai">${st.map(x=>`<i class="${x?"on":""}"></i>`).join("")}</span></a>`}).join("")}</section>`}
/* Halaman satu pekan: hadir, materi, refleksi, misi, syukur */
const pilP=(j,op,v,a)=>`<div class="baris-pil"><span id="l-${a}">${j}</span><div class="pil" role="group" aria-labelledby="l-${a}">${op.map((x,i)=>`<button type="button" data-a="${a}" data-v="${i+1}" aria-pressed="${v===i+1}">${x}</button>`).join("")}</div></div>`;
const lembarP={
 buka:()=>`<section class="lembar"><h3>${J.sambut[0]}</h3><p>${J.sambut[1]}</p><p>${J.sambut[2]}</p></section>
 <section class="lembar"><h3>Starting Point: Self-Mapping</h3><p class="pg">${J.petaInfo}</p>${J.peta.map((x,i)=>`<div class="skala5"><span id="sk-${i}">${x}</span><div class="pil" role="group" aria-labelledby="sk-${i}">${[1,2,3,4,5].map(v=>`<button type="button" data-a="skala" data-i="${i}" data-v="${v}" aria-pressed="${S.d.awal[i]===v}">${v}</button>`).join("")}</div></div>`).join("")}</section>
 <section class="lembar">${area("awal.harapan",J.harapan,"",3)}${area("awal.tantangan",J.tantangan,"",3)}${area("awal.sepakat",J.sepakat,"",3)}</section>`,
 tengah:()=>`<section class="lembar"><h3>Mid-Term Self-Review</h3><p class="pg">Lihat lagi <a href="#/habit/1">habit tracker bulan pertamamu</a>, lalu tulis dengan santai.</p>${J.tengah.map((x,i)=>area("tengah."+i,x)).join("")}</section>`,
 tutup:()=>`<section class="lembar"><h3>My 3-Month Journey</h3><p>${J.tutup}</p>${J.tumbuh.map((x,i)=>`<h4>${x}</h4><div class="dua">${area(`akhir.${i}.0`,"Diriku di pekan 1 (before)","",2)}${area(`akhir.${i}.1`,"Diriku di pekan 12 (after)","",2)}</div>`).join("")}</section>
 <section class="lembar"><h3>${J.surat[0]}</h3>${area("akhir.surat",J.surat[1],"",7)}</section>
 <section class="lembar"><h3>Komitmen Pertumbuhanku Pasca-Program</h3><p>${J.komitmen}</p><label class="cl"><input type="checkbox" data-cek="komitmen" ${S.d.cek.komitmen?"checked":""}><span>Bismillah, aku berkomitmen.</span></label></section>`};
function halPekan(no){const t=temu[no-1];if(!t)return beranda();const p=S.d.pekan[no]||{},m=t.m,l=temu[no],b=temu[no-2];
 return `<div class="mt" style="${A.gaya(m)}" data-pekan="${no}"><header class="kepala"><span class="kep-i">${GB.ikon(m.id,"apung a1")}</span><a class="kembali" href="#/">Semua pekan</a><h1>${A.utuh(t.p.judul)}</h1><p>Pekan ${no} · ${t.p.inti}</p><div class="hadir"><label><input type="checkbox" data-hadir="${t.kode}" ${S.d.hadir[t.kode]?"checked":""}><span>Aku hadir di pekan ${no}</span></label></div></header><div class="badan">
 ${m.khusus?lembarP[m.id]():`<section class="lembar"><h3>Materi pekan ini</h3><p class="pg">${m.judul}. ${t.t.f}.</p><div class="aksi"><a class="tbl utama" href="#/materi/${m.id}">Baca materi</a><a class="tbl" href="#/materi/${m.id}/jurnal">Jurnal materi</a></div></section>`}
 <section class="lembar"><h3>Refleksi pekan ini</h3><div class="isian pendek"><label for="ptgl">Tanggal</label><input type="date" id="ptgl" data-ptgl value="${esc(p.tgl||"")}"></div>${pilP("Mood check-in",J.mood,p.mood,"mood")}${area(`pekan.${no}.ambil`,J.ambil[0],J.ambil[1])}</section>
 <section class="lembar"><h3>Misi pekan ini</h3><p class="misi">${t.p.misi}</p>${pilP("Status misi",J.status,p.misi,"misi")}</section>
 <section class="lembar"><h3>${J.syukur[0]}</h3>${area(`pekan.${no}.syukur`,J.syukur[1])}</section>
 <nav class="langkah kaki" aria-label="Pekan lain">${b?`<a href="#/pekan/${b.no}">Pekan ${b.no}</a>`:"<span></span>"}${l?`<a href="#/pekan/${l.no}">Pekan ${l.no}</a>`:""}</nav></div></div>`}
/* Habit tracker: pilih hari, lalu centang lima kebiasaan */
const hariH={},isiHari=(b,h)=>J.habit.filter((_,i)=>S.d.habit[b]?.[i+"-"+h]).length,terisi=b=>Array.from({length:30},(_,i)=>i+1).filter(h=>isiHari(b,h)).length;
function halHabit(b){b=+b;if(![1,2,3].includes(b))b=1;let a=0;for(let i=1;i<=30;i++)if(isiHari(b,i))a=i;const h=hariH[b]??=Math.min(30,a+1);
 return `<div class="mt" data-bulan="${b}"><header class="kepala polos"><a class="kembali" href="#/tantangan">Semua tantangan</a><h1>Habit tracker</h1><p>${J.habitInfo}</p></header><nav class="tab" aria-label="Pilih bulan">${[1,2,3].map(x=>`<a href="#/habit/${x}" ${x===b?'aria-current="page"':""}>Bulan ${x}</a>`).join("")}</nav><div class="badan">
 <div class="hari30" role="group" aria-label="Pilih hari">${Array.from({length:30},(_,i)=>{const n=isiHari(b,i+1);return `<button type="button" data-a="hari" data-h="${i+1}" class="n${n}" aria-pressed="${h===i+1}" aria-label="Hari ${i+1}, ${n} dari 5 kebiasaan">${i+1}</button>`}).join("")}</div>
 <section class="lembar"><h3>Hari ${h}</h3><div class="cek">${J.habit.map((x,i)=>`<label><input type="checkbox" data-habit="${i}-${h}" ${S.d.habit[b]?.[i+"-"+h]?"checked":""}><span>${x}</span></label>`).join("")}</div></section>
 <section class="lembar"><h3>Bulan ini</h3>${J.habit.map((x,i)=>{const n=Array.from({length:30},(_,d)=>S.d.habit[b]?.[i+"-"+(d+1)]).filter(Boolean).length;return `<div class="batang"><span>${x}</span><b>${n} hari</b><i><u style="width:${n/30*100}%"></u></i></div>`}).join("")}</section>
 <section class="lembar"><h3>Refleksi akhir bulan ${b}</h3>${area("habit."+b,J.habitRef,"",3)}</section></div></div>`}
const nota=m=>`<button type="button" class="buka-nota" data-a="nota" aria-expanded="${!!S.nota}" aria-controls="nota">${GB.ikon("pena")}<span>Catatanku</span></button>
 <aside class="nota-k ${S.nota?"buka":""}" id="nota" aria-label="Catatanku"><div class="nota-j"><label for="nota-t">Catatanku</label><button type="button" data-a="poin">Tambah poin</button><button type="button" class="nota-x" data-a="nota">Tutup</button></div><textarea class="tulis" id="nota-t" data-isi-kunci="${m.id}.catatan" placeholder="Tulis poin penting dari penjelasan mentor">${esc(S.d.isi[m.id+".catatan"]||"")}</textarea></aside>`;
const isiTab={
 baca(m){return `<div class="dua-baca"><div class="kol">${isiTab.bacaan(m)}</div>${nota(m)}</div>`},
 bacaan(m){const n=Math.min(S.d.kartu[m.id]||0,m.kartu.length-1),k=m.kartu[n],semua=S.semua;
  if(semua)return `<div class="alat"><button class="tautan" data-a="satu">Baca satu per satu</button></div>${m.kartu.map((k,i)=>`<article class="kartu"><h2><small>${i+1}</small>${k.j}</h2>${kartu(m,k)}</article>`).join("")}`;
  return `<div class="ruas" role="group" aria-label="Pilih kartu">${m.kartu.map((x,i)=>`<button type="button" data-a="ke" data-n="${i}" class="${i<n?"lewat":i===n?"kini":""}" aria-label="Kartu ${i+1}: ${esc(x.j)}" ${i===n?'aria-current="step"':""}></button>`).join("")}</div>
  <article class="kartu" id="kartu" tabindex="-1"><p class="hit">Kartu ${n+1} dari ${m.kartu.length}</p><h2>${k.j}</h2>${kartu(m,k)}</article>
  <div class="langkah"><button class="tbl" data-a="mundur" ${n?"":"disabled"}>Sebelumnya</button>${n<m.kartu.length-1?`<button class="tbl utama" data-a="maju">Berikutnya</button>`:`<button class="tbl utama" data-a="tamat">Selesai, buka jurnalku</button>`}</div><div class="alat"><button class="tautan" data-a="semua">Tampilkan semua kartu</button></div>`},
 jurnal(m){const cek=()=>m.kenal?`<fieldset class="cek"><legend>${m.kenal.j}</legend>${m.kenal.x.map((x,i)=>`<label><input type="checkbox" data-cek="${m.id}.kenal.${i}" ${S.d.cek[m.id+".kenal."+i]?"checked":""}><span>${x}</span></label>`).join("")}</fieldset>`:"";
  return `<h2>Jurnalku</h2><p class="pg">Ini ruang pribadimu, jadi tulis saja dengan jujur. Tulisanmu tidak dikirim ke siapa pun.</p>
  ${m.lembar.map((l,n)=>`<section class="lembar"><h3>${l.j}</h3>${l.i?`<p class="pg">${l.i}</p>`:""}${l.kenal?cek():""}${l.x.map((x,i)=>area(`${m.id}.lembar.${n}.${i}`,x[0],x[1],2)).join("")}</section>`).join("")}`},
 diskusi(m){return `<h2>${m.diskusi.j}</h2>${m.diskusi.x.map((k,i)=>k[3]?"":`<article class="kasus"><h3>${k[0]}</h3>${k[1]?`<p>${k[1]}</p>`:""}${k[2].map((t,n)=>area(`${m.id}.diskusi.${i}.${n}`,t)).join("")}</article>`).join("")}`},
 peta(m){return `<h2>${m.peta.j}</h2><div class="peta">${m.peta.x.map((k,i)=>`<div>${area(m.id+".peta."+i,k[0],k[1],4)}</div>`).join("")}</div>`},
 tantangan(m){const t=S.d.tantang[m.id]||{},q=m.tantangan,n=hitung(m),ini=x=>Array.isArray(x)?x:[x,""];
  const kotak=(i,d,l)=>`<label class="ktk"><input type="checkbox" data-tan="${i}-${d}" ${t[i+"-"+d]?"checked":""} aria-label="${esc(l)}"><span aria-hidden="true"></span></label>`;
  return `<h2>${q.j}</h2>${q.info?`<p class="pg">${q.info}</p>`:""}
  ${q.harian?`<ol class="harian">${q.x.map((x,i)=>`<li>${kotak(0,i,"Hari "+(i+1)+": "+x)}<div><b>Hari ${i+1}</b><span>${x}</span></div>${q.catatan?`<div class="har-c">${area(m.id+".muhasabah."+i,q.catatan,"",1)}</div>`:""}</li>`).join("")}</ol>`:`<div class="gulung"><table class="tan"><thead><tr><th scope="col">Hari ke-</th>${HR.map((d,i)=>`<th scope="col">${q.hari?q.hari[i]:d}</th>`).join("")}</tr></thead><tbody>${q.x.map(ini).map((x,i)=>`<tr><th scope="row">${x[0]}${x[1]?`<small>${x[1]}</small>`:""}</th>${HR.map((_,d)=>`<td>${q.akhir===i&&d<6?"":kotak(i,d,x[0]+", hari "+(d+1))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
  <p class="hasil" id="hasil-tan"><b>${n} dari 7 hari.</b> Sampaikan angka ini ke mentormu saat bertemu.</p>
  ${m.refleksi?`<section class="lembar">${m.refleksi.map((x,i)=>area(m.id+".refleksi."+i,x)).join("")}</section>`:""}`}
};
function halMateri(id,t="baca"){
 const m=byId(id);if(!m)return beranda();if(!tab(m).some(x=>x[0]===t))t="baca";const st=status(m),ts=daftarTemu(m);
 return `<div style="${A.gaya(m)}" class="mt" data-id="${id}" data-tab="${t}"><header class="kepala"><span class="kep-i">${GB.ikon(m.id,"apung a1")}</span><a class="kembali" href="${t==="tantangan"?"#/tantangan":"#/"}">${t==="tantangan"?"Semua tantangan":"Semua materi"}</a><h1>${A.utuh(m.judul)}</h1><p>${m.hook}</p>
 <p class="dibahas">Dibahas di ${ts.map(x=>`<a href="#/pekan/${x.no}">Pekan ${x.no}</a>`).join(" dan ")}</p></header>
 <nav class="tab" aria-label="Bagian materi">${tab(m).map(x=>`<a href="#/materi/${id}/${x[0]}" ${x[0]===t?'aria-current="page"':""} class="${st[x[0]]?"sdh":""}">${x[1]}</a>`).join("")}</nav>
 <div class="badan">${isiTab[t](m)}</div></div>`}
function lainnya(){const p=S.d.profil,f=(k,l,x="")=>`<div class="isian"><label for="p-${k}">${l}</label><input id="p-${k}" data-profil="${k}" value="${esc(p[k]||"")}" ${x}></div>`;
 return `<div class="mt satu"><header class="kepala polos"><h1>Milikku</h1></header><div class="badan">
 <section class="lembar"><h3>Data diri</h3><div class="dua">${f("nama","Nama lengkap",'autocomplete="name"')}${f("panggilan","Nama panggilan")}${f("kampus","Kampus")}${f("jurusan","Jurusan dan angkatan")}${f("kelompok","Nama circle / kelompok")}${f("mentor","Nama mentor")}${f("periode","Periode program")}${f("motto","Motto pribadiku")}</div></section>
 <section class="lembar" id="simpan-pdf"><h3>Simpan jurnalku</h3><p class="pg">Jadi PDF berisi tulisanmu, bisa dibaca di HP atau dicetak. Di jendela cetak, pilih “Simpan sebagai PDF”.</p><div class="dua"><div class="isian"><label for="c-m">Isi</label><select id="c-m"><option value="semua">Semua</option><option value="pekan">Jurnal 12 pekan saja, tanpa materi</option>${materi.map(m=>`<option value="${m.id}">${m.pendek}</option>`).join("")}</select></div><div class="isian"><label for="c-k">Ukuran</label><select id="c-k"><option>A4</option><option>A5</option></select></div></div>
 <div class="aksi baris-aksi"><button class="tbl utama" data-a="cetak" data-isi="1">Simpan jurnalku (PDF)</button><button class="tbl" data-a="cetak" data-isi="0">Cetak lembar kosong</button></div></section>
 <section class="lembar"><h3>Bagikan progres ke mentor</h3><p class="pg">Hanya jumlah kehadiran, misi, dan tantangan. Isi jurnalmu tidak ikut.</p><button class="tbl" data-a="bagi">Salin progres</button></section>
 <section class="lembar"><h3>Pindah ke HP baru</h3><p class="pg">Tulisanmu hanya ada di browser ini. Sebelum ganti HP atau membersihkan browser, lakukan ini.</p><ol class="urut"><li><b>Di HP lama</b><span>Tekan “Simpan tulisanku”, lalu kirim berkasnya ke HP baru. Berkas ini bukan untuk dibaca, jadi tidak perlu dibuka.</span></li><li><b>Di HP baru</b><span>Buka web ini, tekan “Masukkan tulisanku”, lalu pilih berkas tadi.</span></li></ol><button class="tbl" data-a="simpan">Simpan tulisanku</button> <label class="tbl berkas">Masukkan tulisanku<input type="file" id="pulih" accept=".json,application/json"></label></section>
 <section class="lembar"><button class="tautan bahaya" data-a="hapus">Hapus semua tulisanku dari perangkat ini</button></section></div></div>`}
/* Halaman menu Tantangan: yang sedang berjalan di atas, lalu yang belum dimulai, lalu yang selesai */
function tantanganku(){
 const jalan=materi.filter(m=>hitung(m)>0&&hitung(m)<7).sort((a,b)=>(b.id===S.d.tanId)-(a.id===S.d.tanId)),usai=materi.filter(m=>hitung(m)>=7);let baru=materi.filter(m=>!hitung(m)),awal=[];
 if(!jalan.length&&baru.length){awal=[[...baru].reverse().find(m=>daftarTemu(m).some(t=>S.d.hadir[t.kode]))||baru[0]];baru=baru.filter(m=>m!==awal[0])}
 const kartuT=m=>{const n=Math.min(hitung(m),7);return `<a class="baris" href="#/materi/${m.id}/tantangan" style="${A.gaya(m)}"><span class="ik">${GB.ikon(m.id)}</span><span class="bj"><em>${m.pendek}</em><b>${m.tantangan.j}</b><small>${n>=7?"Selesai 7 hari":n?`${n} dari 7 hari`:"Belum dimulai"}</small></span><span class="maju" aria-hidden="true">${HR.map(d=>`<i class="${d<=n?"on":""}"></i>`).join("")}</span></a>`};
 const bagian=(j,x)=>x.length?`<h2>${j}</h2>${x.map(kartuT).join("")}`:"";
 return `<header class="kepala polos lebar"><h1>Tantangan</h1><p>Kebiasaan harian selama tiga bulan, dan satu tantangan tujuh hari di tiap materi.</p></header><section class="daftar"><h2>Habit tracker</h2><div class="tiga">${[1,2,3].map(b=>`<a class="bln" href="#/habit/${b}"><b>Bulan ${b}</b><small>${terisi(b)?terisi(b)+" dari 30 hari":"Belum dimulai"}</small><i><u style="width:${terisi(b)/30*100}%"></u></i></a>`).join("")}</div>${bagian("Sedang berjalan",jalan)}${bagian("Mulai dari sini",awal)}${bagian("Belum dimulai",baru)}${bagian("Sudah selesai",usai)}</section>`}
const pemilik=()=>{const n=(S.d.profil.nama||"").trim();$("#pemilik").innerHTML=n?`Jurnal by <b>${esc(n)}</b>`:`<a href="#/lainnya">Isi namamu</a>`};
function lukis(fokus){
 const [,a,id,t]=(location.hash||"#/").split("/");
 pemilik();app.innerHTML=a==="materi"?halMateri(id,t):a==="lainnya"?lainnya():a==="tantangan"?tantanganku():a==="habit"?halHabit(id):a==="pekan"?halPekan(+id):beranda();
 app.querySelectorAll("textarea").forEach(A.tinggi);
 app.querySelectorAll("input[type=range][data-isi-kunci]").forEach(x=>x.value=S.d.isi[x.dataset.isiKunci]||5);
 document.querySelectorAll("[data-nav]").forEach(x=>x.dataset.nav===(a==="materi"||a==="pekan"?(t==="tantangan"?"tantangan":""):a==="habit"?"tantangan":a||"")?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current"));
 const k=app.querySelector('.tab [aria-current]');if(k)k.parentNode.scrollLeft=k.offsetLeft-60;
 if(fokus)$("#kartu")?.focus({preventScroll:true})}
const pindah=()=>{const lama=pindah.l||"",baru=location.hash;pindah.l=baru;S.semua=false;lukis();const sama=lama.split("/")[2]&&lama.split("/")[2]===baru.split("/")[2];if(!sama){scrollTo(0,0);if(!tenang)app.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.2,.8,.3,1)"})}else if($(".tab")){const y=$(".tab").getBoundingClientRect().top+scrollY-60;if(scrollY>y)scrollTo(0,y)}};
addEventListener("hashchange",pindah);
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.isiKunci){S.d.isi[t.dataset.isiKunci]=t.value;S.ketik=true;S.simpan()}else if(t.dataset.profil){S.d.profil[t.dataset.profil]=t.value;pemilik();S.ketik=true;S.simpan()}});
document.addEventListener("change",e=>{const t=e.target,id=t.closest("[data-id]")?.dataset.id;
 if(t.dataset.hadir){if(t.checked)S.d.hadir[t.dataset.hadir]=A.hariIni();else delete S.d.hadir[t.dataset.hadir];S.langsung();if(t.checked)kabar("Satu kelopak terisi")}
 else if("ptgl"in t.dataset){(S.d.pekan[t.closest("[data-pekan]").dataset.pekan]??={}).tgl=t.value;S.simpan()}
 else if(t.dataset.habit){const b=t.closest("[data-bulan]").dataset.bulan,o=S.d.habit[b]??={};if(t.checked)o[t.dataset.habit]=1;else delete o[t.dataset.habit];S.simpan();const k=t.dataset.habit,y=scrollY;lukis();scrollTo(0,y);$(`[data-habit="${k}"]`)?.focus({preventScroll:true})}
 else if(t.dataset.cek){if(t.checked)S.d.cek[t.dataset.cek]=1;else delete S.d.cek[t.dataset.cek];S.simpan()}
 else if(t.dataset.tan){const o=S.d.tantang[id]??={};if(t.checked)o[t.dataset.tan]=1;else delete o[t.dataset.tan];S.d.tanId=id;S.simpan();const n=hitung(byId(id));$("#hasil-tan b").textContent=n+" dari 7 hari."}
 else if(t.id==="pulih"&&t.files[0]){t.files[0].text().then(x=>{const d=JSON.parse(x);if(d.jenis!=="genh-mentee"||!d.data||typeof d.data!=="object")throw 0;return A.popup({ikon:"tukar",judul:"Masukkan tulisan dari berkas ini?",isi:"Tulisan yang sekarang ada di perangkat ini akan <b>diganti</b> dengan isi berkas.",ya:"Ya, masukkan",batal:"Batal"}).then(y=>{if(y){S.ganti(d.data);lukis();A.popup({ikon:"sukses",judul:"Tulisanmu sudah masuk",isi:"Semua isinya sudah kembali di perangkat ini.",ya:"Alhamdulillah"})}})}).catch(()=>A.popup({ikon:"awas",judul:"Berkasnya tidak cocok",isi:"Pilih berkas yang namanya diawali <b>jurnal-genh</b>, hasil dari tombol “Simpan tulisanku”.",ya:"Mengerti"}));t.value=""}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const w=b.closest("[data-id]"),id=w?.dataset.id,m=id&&byId(id),a=b.dataset.a;
 const ke=n=>{S.d.kartu[id]=n;S.simpan();lukis(true);const y=$(".ruas").getBoundingClientRect().top+scrollY-120;scrollTo({top:Math.min(scrollY,y),behavior:"instant"})};
 const n=S.d.kartu[id]||0;
 if(a==="nota"){S.nota=!S.nota;$("#nota").classList.toggle("buka",S.nota);$(".buka-nota").setAttribute("aria-expanded",S.nota);(S.nota?$("#nota-t"):$(".buka-nota")).focus({preventScroll:true});return}
 if(a==="poin"){const t=$("#nota-t"),p=t.selectionStart,d=t.value.slice(0,p);t.setRangeText((d&&!d.endsWith("\n")?"\n":"")+"• ",p,t.selectionEnd,"end");t.dispatchEvent(new Event("input",{bubbles:true}));t.focus({preventScroll:true});return}
 if(a==="maju")ke(n+1);else if(a==="mundur")ke(n-1);else if(a==="ke")ke(+b.dataset.n);
 else if(a==="tamat"){S.d.selesai[id]=1;S.simpan();location.hash=`#/materi/${id}/jurnal`}
 else if(a==="semua"){S.semua=true;S.d.selesai[id]=1;S.simpan();lukis()}else if(a==="satu"){S.semua=false;lukis()}
 else if(a==="cetak"){if(b.dataset.isi==="1")S.d.disimpan=tuntas().length;S.langsung();open(`cetak.html?u=mentee&m=${$("#c-m").value}&k=${$("#c-k").value}&isi=${b.dataset.isi}`,"_blank")}
 else if(a==="bagi"){const h=hadir(),x=`Progres Gen H Academy\nNama: ${S.d.profil.nama||"-"}\nHadir: ${h.size} dari 12 pekan\nMisi tuntas: ${temu.filter(t=>S.d.pekan[t.no]?.misi===1).length} dari 12\n`+materi.filter(m=>hitung(m)).map(m=>`${m.pendek}: tantangan ${hitung(m)}/7 hari`).join("\n");A.salin(x).then(()=>kabar("Progres disalin. Tempel di chat mentormu."))}
 else if(a==="skala"||a==="mood"||a==="misi"){const v=+b.dataset.v,o=a==="skala"?S.d.awal:S.d.pekan[b.closest("[data-pekan]").dataset.pekan]??={},k=a==="skala"?b.dataset.i:a,on=o[k]!==v;if(on)o[k]=v;else delete o[k];S.simpan();b.closest(".pil").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b&&on));if(a==="misi"&&on&&v===1)kabar("Misi pekan ini tuntas, alhamdulillah")}
 else if(a==="hari"){hariH[b.closest("[data-bulan]").dataset.bulan]=+b.dataset.h;const y=scrollY;lukis();scrollTo(0,y);$(`[data-h="${b.dataset.h}"]`)?.focus({preventScroll:true})}
 else if(a==="nanti"){S.d.disimpan=tuntas().length;S.simpan();lukis()}
 else if(a==="simpan"){S.langsung();A.unduh(`jurnal-genh-${(S.d.profil.nama||"mentee").trim().replace(/\W+/g,"-").toLowerCase()}-${A.hariIni()}.json`,JSON.stringify({jenis:"genh-mentee",data:S.d}),"application/json")}
 else if(a==="hapus")A.popup({ikon:"hapus",judul:"Hapus semua isi jurnal?",isi:"Semua tulisan, kehadiran, dan tantanganmu di perangkat ini akan hilang dan <b>tidak bisa dikembalikan</b>.",lain:"Simpan jurnalku dulu",ya:"Ya, hapus semua",batal:"Batal",bahaya:true}).then(y=>{if(y==="lain")$("#simpan-pdf [data-isi=\"1\"]").click();else if(y){S.hapus();location.hash="#/";lukis();A.popup({ikon:"sukses",judul:"Jurnal sudah kosong",isi:"Kamu bisa mulai menulis lagi dari awal.",ya:"Oke"})}})});
document.addEventListener("keydown",e=>{const t=e.target;
 if(e.key==="Escape"&&S.nota&&innerWidth<1040){$(".nota-x")?.click();return}
 if(t.id==="nota-t"&&e.key==="Enter"&&!e.shiftKey&&!e.isComposing){const p=t.selectionStart,b=t.value.lastIndexOf("\n",p-1)+1,l=t.value.slice(b,p);if(l.startsWith("• ")){e.preventDefault();if(l.trim()==="•")t.setRangeText("",b,p,"end");else t.setRangeText("\n• ",p,t.selectionEnd,"end");t.dispatchEvent(new Event("input",{bubbles:true}))}}
 if(e.target.matches("textarea,input,select")||!$("#kartu"))return;if(e.key==="ArrowRight")$('[data-a=maju]')?.click();if(e.key==="ArrowLeft")$('[data-a=mundur]:not([disabled])')?.click()});
/* lembar catatan naik di atas papan ketik HP */
const V=window.visualViewport;if(V){const g=()=>document.documentElement.style.setProperty("--ketik",Math.max(0,Math.round(innerHeight-V.height-V.offsetTop))+"px");V.addEventListener("resize",g);V.addEventListener("scroll",g)}
/* Halaman pembuka: sampul jurnal dikelilingi ikon belajar, terbuka saat diketuk. Muncul sekali tiap jurnal dibuka. */
const tenang=matchMedia("(prefers-reduced-motion:reduce)").matches;
const terbang=[["mulia",-.62,-.78,60],["bulan",.6,-.84,48],["laptop",.9,-.3,62],["bunga",-.95,-.22,46],["gelas",.72,.36,54],["stabilo",-.8,.4,50],["lampu",-.12,-.98,46],["kacamata",.98,.86,52],["tanaman",-.98,.96,54],["amplop",-.42,.98,42],["bohlam",.4,1.02,44]];
function pembuka(){
 const nama=sapaan(),e=document.createElement("section"),lain=[...document.body.children].filter(x=>x.tagName!=="SCRIPT");
 e.className="pembuka";e.setAttribute("role","dialog");e.setAttribute("aria-modal","true");e.setAttribute("aria-labelledby","pb-j");
 e.innerHTML=`<div class="pb-p" aria-hidden="true">${terbang.map(([n,x,y,u],i)=>`<span class="pb-i" style="--x:${x};--y:${y};--u:${u}px;--n:${i}"><i class="f${i%3+1}">${GB.ikon(n)}</i></span>`).join("")}
 <div class="pb-b"><div class="pb-h"><b>Bismillah</b>${"<i></i>".repeat(7)}</div><div class="pb-d"></div><div class="pb-s"><span>${GB.ikon("bunga")}</span><b>Jurnal Mentee</b><small>Gen H Academy</small>${nama?`<em>${esc(nama)}</em>`:""}</div></div></div>
 <div class="pb-t"><p>Assalamu'alaikum${nama?", "+esc(nama):""}</p><h1 id="pb-j">Ahlan wa sahlan</h1><p class="pb-k">di ruangmu untuk belajar dan bertumbuh bersama Gen H Academy</p><button class="tbl utama" type="button">Buka jurnalku</button></div>`;
 lain.forEach(x=>x.inert=true);document.documentElement.classList.add("ada-pembuka");document.body.append(e);
 const b=$("button",e);b.focus({preventScroll:true});
 b.onclick=()=>{b.disabled=true;try{sessionStorage.setItem("genh.pembuka","1")}catch{}
  e.classList.add("buka");setTimeout(()=>{lain.forEach(x=>x.inert=false);document.documentElement.classList.remove("ada-pembuka");e.remove();app.focus({preventScroll:true})},tenang?0:1750)}}
pindah.l=location.hash;lukis();
let sudah=false;try{sudah=!!sessionStorage.getItem("genh.pembuka")}catch{}
if(!sudah&&/^(#\/?)?$/.test(location.hash))pembuka();
})();
