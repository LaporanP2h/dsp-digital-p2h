const SURFACE=['Oli Mesin','Oli Rem / Brake','Air Radiator','Oli Steering / Kemudi','Air Wiper','Tangki Cadangan Air','Air Aki','Bahan Bakar/BBM'];
const COMPONENTS=['Tali Kipas','Terminal Aki','Roda dan Tekanan','Kekencangan Baut Roda','Periksa Badan Mobil','Kaca Spion','Semua Lampu','Klakson','Pembersih Kaca / Wiper','Sabuk Pengaman','Fungsi Steering / Kemudi','Instrumen Panel','Fungsi Parking Brake','Fungsi Kopling','Fungsi Tuas Transmisi','Fungsi Service Brake','Alarm Mundur','Lampu Rotary','Alat Pemadam Api','Dongkrak & Kunci','Roda Cadangan'];
const $=id=>document.getElementById(id), v=id=>$(id)?.value||'';
function buildChecks(target,items,key,opts){$(target).innerHTML=items.map((name,i)=>`<div class="item"><div class="itemname">${name}</div><div class="segment">${opts.map((o,j)=>`<label><input type="radio" name="${key}${i}" value="${o}"><span>${o}</span></label>`).join('')}</div></div>`).join('')}
buildChecks('surface',SURFACE,'s',['Cukup','Kurang']);
buildChecks('components',COMPONENTS,'c',['Baik','Tidak Baik']);
$('surface').insertAdjacentHTML('beforeend',`<div class="item"><div class="itemname">Kebocoran Oli/Air</div><div class="segment"><label><input type="radio" name="leak" value="Ada"><span>Ada</span></label><label><input type="radio" name="leak" value="Tidak Ada"><span>Tidak ada</span></label></div></div>`);
for(let i=1;i<=6;i++)$('trips').insertAdjacentHTML('beforeend',`<div class="trip"><div class="triphead"><span>Perjalanan ${i}</span><span>Awal & Akhir</span></div><div class="tripgrid">
<div class="field"><label>Jam awal</label><input id="t${i}start" type="time"></div><div class="field"><label>Jam akhir</label><input id="t${i}end" type="time"></div>
<div class="field"><label>KM awal</label><input id="t${i}km1" inputmode="decimal"></div><div class="field"><label>KM akhir</label><input id="t${i}km2" inputmode="decimal"></div>
<div class="field"><label>HM awal</label><input id="t${i}hm1"></div><div class="field"><label>HM akhir</label><input id="t${i}hm2"></div>
<div class="field wide"><label>Rute / tujuan</label><input id="t${i}route" placeholder="Contoh: Mess – Bandara"></div>
<div class="field wide"><label>Job / pekerjaan</label><input id="t${i}job" placeholder="Contoh: Antar jemput karyawan"></div>
<div class="field wide"><label>Driver / pengemudi</label><input id="t${i}driver" placeholder="Nama driver"></div></div></div>`);
$('date').value=new Date().toLocaleDateString('en-CA');
const fieldIds=['date','unit','meter','location','shift','driver','inspector','fuelMeter','fuelLiter','notes',...Array.from({length:6},(_,i)=>['start','end','km1','km2','hm1','hm2','route','job','driver'].map(k=>`t${i+1}${k}`)).flat()];
function saveDraft(){try{const d={};fieldIds.forEach(id=>d[id]=v(id));document.querySelectorAll('input[type=radio]:checked').forEach(x=>d['radio:'+x.name]=x.value);localStorage.setItem('dsp-p2h-draft',JSON.stringify(d));}catch(e){}}
function restoreDraft(){try{const d=JSON.parse(localStorage.getItem('dsp-p2h-draft')||'{}');fieldIds.forEach(id=>{if(d[id]!==undefined)$(id).value=d[id]});Object.entries(d).filter(([k])=>k.startsWith('radio:')).forEach(([k,val])=>{let el=document.querySelector(`input[name="${k.slice(6)}"][value="${CSS.escape(val)}"]`);if(el)el.checked=true})}catch(e){}}
document.addEventListener('input',saveDraft);document.addEventListener('change',saveDraft);restoreDraft();
function setupSig(id){const c=$(id),ctx=c.getContext('2d');let drawing=false,last=null;function resize(){const ratio=window.devicePixelRatio||1,w=c.clientWidth,h=116;c.width=w*ratio;c.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);ctx.lineWidth=2.1;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#17251c'}resize();window.addEventListener('resize',()=>{const data=c.toDataURL();resize();const im=new Image();im.onload=()=>ctx.drawImage(im,0,0,c.clientWidth,116);im.src=data});function point(e){const r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}c.addEventListener('pointerdown',e=>{drawing=true;last=point(e);c.setPointerCapture(e.pointerId);e.preventDefault()});c.addEventListener('pointermove',e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;e.preventDefault()});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>c.addEventListener(ev,()=>drawing=false))}
['sigDriver','sigChecked'].forEach(setupSig);
function clearSig(id){const c=$(id);c.getContext('2d').clearRect(0,0,c.width,c.height);saveDraft()}
const sig=id=>$(id).toDataURL('image/png');
const selected=name=>document.querySelector(`input[name="${name}"]:checked`)?.value||'';
function px(x){return x*612/918}function py(y){return 792-y*792/1188}
function put(page,font,text,x,y,size=10){if(text===undefined||text===null||String(text)==='')return;page.drawText(String(text),{x:px(x),y:py(y),size:size*612/918,font,color:PDFLib.rgb(.08,.12,.09),maxWidth:px(250)})}
function mark(page,x,y){
 // Draw a vector checkmark instead of a Unicode glyph; this works with PDF standard fonts.
 const color=PDFLib.rgb(.08,.12,.09);
 page.drawLine({start:{x:px(x),y:py(y+3)},end:{x:px(x+4),y:py(y+7)},thickness:1.7,color});
 page.drawLine({start:{x:px(x+4),y:py(y+7)},end:{x:px(x+13),y:py(y-3)},thickness:1.7,color});
}
async function makePDF(){
 if(!v('date')||!v('unit')||!v('driver')){alert('Tanggal, nomor unit, dan nama driver wajib diisi.');return}
 if(!window.PDFLib){alert('Pustaka PDF belum siap. Pastikan perangkat online sekali, lalu muat ulang.');return}
 try{
 $('status').textContent='Menyusun PDF pada formulir master...';
 const bytes=await fetch('FORM_P2H.pdf').then(r=>{if(!r.ok)throw Error('File master PDF tidak ditemukan');return r.arrayBuffer()});
 const pdf=await PDFLib.PDFDocument.load(bytes),page=pdf.getPages()[0],font=await pdf.embedFont(PDFLib.StandardFonts.Helvetica);
 const date=new Date(v('date')+'T00:00:00').toLocaleDateString('id-ID');
 // Header metadata overlays placed inside the blank cells of the original master.
 put(page,font,date,145,112,11);put(page,font,v('unit'),260,112,11);put(page,font,v('meter'),390,112,11);put(page,font,v('location'),520,112,10);
 if(v('shift')==='S')mark(page,690,112);if(v('shift')==='M')mark(page,720,112);
 // Surface checks, matching master row centers.
 const ys=[231,253,276,299,323,347,370,394];
 ys.forEach((y,i)=>{const c=selected('s'+i);if(c==='Cukup')mark(page,172,y);if(c==='Kurang')mark(page,222,y)});
 const leak=selected('leak');if(leak==='Ada')mark(page,173,466);if(leak==='Tidak Ada')mark(page,222,466);
 // Components: left column 11 items, right column 10 items.
 const leftY=[231,253,276,299,323,347,370,394,417,441,465];
 leftY.forEach((y,i)=>{if(selected('c'+i)==='Baik')mark(page,458,y);if(selected('c'+i)==='Tidak Baik')mark(page,496,y)});
 const rightY=[231,253,276,299,323,347,370,394,417,441];
 rightY.forEach((y,i)=>{let ix=i+11;if(selected('c'+ix)==='Baik')mark(page,693,y);if(selected('c'+ix)==='Tidak Baik')mark(page,729,y)});
 put(page,font,v('fuelMeter'),65,535,10);put(page,font,v('fuelLiter'),180,535,10);
 put(page,font,v('driver'),60,615,10);put(page,font,v('inspector'),190,615,10);
 put(page,font,v('notes'),320,615,10);
 const dimg=await pdf.embedPng(sig('sigDriver'));page.drawImage(dimg,{x:px(60),y:py(675),width:px(65),height:px(25)});
 const iimg=await pdf.embedPng(sig('sigChecked'));page.drawImage(iimg,{x:px(190),y:py(675),width:px(65),height:px(25)});
 // Logbook identity fields
 put(page,font,date,145,690,10);put(page,font,v('unit'),275,690,10);put(page,font,v('location'),505,690,10);if(v('shift')==='S')mark(page,690,690);if(v('shift')==='M')mark(page,720,690);
 const rowY=[755,779,803,827,851,875,899,923,947,971,995,1019];
 for(let i=1;i<=6;i++){const y1=rowY[(i-1)*2],y2=rowY[(i-1)*2+1];
  put(page,font,v(`t${i}start`),130,y1,9);put(page,font,v(`t${i}km1`),220,y1,9);put(page,font,v(`t${i}hm1`),325,y1,9);
  put(page,font,v(`t${i}end`),130,y2,9);put(page,font,v(`t${i}km2`),220,y2,9);put(page,font,v(`t${i}hm2`),325,y2,9);
  put(page,font,v(`t${i}route`),405,y1,8);put(page,font,v(`t${i}route`),405,y2,8);
  put(page,font,v(`t${i}job`),585,y1,8);put(page,font,font?'':'',585,y2,8);
  put(page,font,v(`t${i}driver`)||v('driver'),790,y1,8);put(page,font,v(`t${i}driver`)||v('driver'),790,y2,8);
 }
 put(page,font,v('driver'),80,1120,9);put(page,font,v('inspector'),520,1120,9);
 // Reuse the same two captured signatures in the corresponding fields of both master forms.
 page.drawImage(dimg,{x:px(270),y:py(1160),width:px(60),height:px(24)});
 page.drawImage(iimg,{x:px(700),y:py(1160),width:px(60),height:px(24)});
 const out=await pdf.save(),blob=new Blob([out],{type:'application/pdf'}),filename=`DSP_P2H_${v('unit').replace(/[^a-z0-9_-]/gi,'_')}_${v('date')}.pdf`,file=new File([blob],filename,{type:'application/pdf'});
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 $('status').textContent='PDF master berhasil dibuat dan diunduh. Bagikan file tersebut melalui WhatsApp.';
 if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Laporan DSP P2H',text:`P2H & Log Book unit ${v('unit')} - ${date}`});$('status').textContent='Menu berbagi terbuka. Pilih WhatsApp dan tujuan pengiriman.'}catch(e){}}
 else{window.open('https://wa.me/?text='+encodeURIComponent(`Laporan DSP P2H unit ${v('unit')} tanggal ${date}. PDF sudah diunduh, silakan lampirkan file.`),'_blank')}
 }catch(e){console.error(e);$('status').textContent='Gagal membuat PDF: '+e.message;alert('Gagal membuat PDF: '+e.message)}
}
function resetForm(){if(!confirm('Hapus seluruh isian?'))return;document.querySelectorAll('input,textarea,select').forEach(e=>{if(e.type==='radio')e.checked=false;else e.value=''});$('date').value=new Date().toLocaleDateString('en-CA');['sigDriver','sigChecked'].forEach(clearSig);localStorage.removeItem('dsp-p2h-draft');saveDraft()}
function updateOnline(){ $('offlineBadge').textContent=navigator.onLine?'● Online':'● Offline';$('offlineBadge').style.color=navigator.onLine?'#d9eee1':'#ffe0a6'}
window.addEventListener('online',updateOnline);window.addEventListener('offline',updateOnline);updateOnline();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
