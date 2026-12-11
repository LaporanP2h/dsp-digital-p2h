'use strict';
const SURFACE=['Oli Mesin','Oli Rem / Brake','Air Radiator','Oli Steering / Kemudi','Air Wiper','Tangki Cadangan Air','Air Aki','Bahan Bakar/BBM'];
const COMPONENTS=['Tali Kipas','Terminal Aki','Roda dan Tekanan','Kekencangan Baut Roda','Periksa Badan Mobil','Kaca Spion','Semua Lampu','Klakson','Pembersih Kaca / Wiper','Sabuk Pengaman','Fungsi Steering / Kemudi','Instrumen Panel','Fungsi Parking Brake','Fungsi Kopling','Fungsi Tuas Transmisi','Fungsi Service Brake','Alarm Mundur','Lampu Rotary','Alat Pemadam Api','Dongkrak & Kunci','Roda Cadangan'];
const $=id=>document.getElementById(id), v=id=>$(id)?.value?.trim()||'';
function buildChecks(target,items,key,opts){$(target).innerHTML=items.map((name,i)=>`<div class="item"><div class="itemname">${name}</div><div class="segment">${opts.map(o=>`<label><input type="radio" name="${key}${i}" value="${o}"><span>${o}</span></label>`).join('')}</div></div>`).join('')}
buildChecks('surface',SURFACE,'s',['Cukup','Kurang']);
buildChecks('components',COMPONENTS,'c',['Baik','Tidak Baik']);
$('surface').insertAdjacentHTML('beforeend',`<div class="item"><div class="itemname">Kebocoran Oli/Air</div><div class="segment"><label><input type="radio" name="leak" value="Ada"><span>Ada</span></label><label><input type="radio" name="leak" value="Tidak Ada"><span>Tidak ada</span></label></div></div>`);
for(let i=1;i<=6;i++)$('trips').insertAdjacentHTML('beforeend',`<div class="trip"><div class="triphead"><span>Perjalanan ${i}</span><span>Awal & Akhir</span></div><div class="tripgrid">
<div class="field"><label>Jam awal</label><input id="t${i}start" type="time"></div><div class="field"><label>Jam akhir</label><input id="t${i}end" type="time"></div>
<div class="field"><label>KM awal</label><input id="t${i}km1" inputmode="decimal"></div><div class="field"><label>KM akhir</label><input id="t${i}km2" inputmode="decimal"></div>
<div class="field"><label>HM awal</label><input id="t${i}hm1" inputmode="decimal"></div><div class="field"><label>HM akhir</label><input id="t${i}hm2" inputmode="decimal"></div>
<div class="field wide"><label>Rute / tujuan</label><input id="t${i}route" placeholder="Contoh: Mess – Bandara"></div>
<div class="field wide"><label>Job / pekerjaan</label><input id="t${i}job" placeholder="Contoh: Antar jemput karyawan"></div>
<div class="field wide"><label>Driver / pengemudi perjalanan ${i}</label><input id="t${i}driver" placeholder="Nama pengemudi perjalanan ini"></div></div></div>`);
$('date').value=new Date().toLocaleDateString('en-CA');
const tripFields=Array.from({length:6},(_,i)=>['start','end','km1','km2','hm1','hm2','route','job','driver'].map(k=>`t${i+1}${k}`)).flat();
const fieldIds=['date','unit','meter','location','shift','driver','inspector','fuelMeter','fuelLiter','notes',...tripFields];
function saveDraft(){try{const d={};fieldIds.forEach(id=>d[id]=v(id));document.querySelectorAll('input[type=radio]:checked').forEach(x=>d['radio:'+x.name]=x.value);d.sigDriver=$('sigDriver')?.toDataURL('image/png');d.sigChecked=$('sigChecked')?.toDataURL('image/png');localStorage.setItem('dsp-p2h-v3-draft',JSON.stringify(d));}catch(e){}}
function restoreDraft(){try{const d=JSON.parse(localStorage.getItem('dsp-p2h-v3-draft')||'{}');fieldIds.forEach(id=>{if(d[id]!==undefined)$(id).value=d[id]});Object.entries(d).filter(([k])=>k.startsWith('radio:')).forEach(([k,val])=>{const el=document.querySelector(`input[name="${k.slice(6)}"][value="${CSS.escape(val)}"]`);if(el)el.checked=true});return d}catch(e){return{}}}
function setupSig(id){const c=$(id),ctx=c.getContext('2d');let drawing=false,last=null;function resize(){const ratio=window.devicePixelRatio||1,w=c.clientWidth||300,h=116;const old=c.toDataURL();c.width=w*ratio;c.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);ctx.lineWidth=2.1;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#17251c';if(old){const im=new Image();im.onload=()=>ctx.drawImage(im,0,0,w,h);im.src=old}}resize();window.addEventListener('resize',()=>{const data=c.toDataURL();resize();const im=new Image();im.onload=()=>ctx.drawImage(im,0,0,c.clientWidth,116);im.src=data});function point(e){const r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}c.addEventListener('pointerdown',e=>{drawing=true;last=point(e);c.setPointerCapture(e.pointerId);e.preventDefault()});c.addEventListener('pointermove',e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;e.preventDefault();});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>c.addEventListener(ev,()=>{drawing=false;saveDraft()}));}
['sigDriver','sigChecked'].forEach(setupSig);
const saved=restoreDraft();
function restoreSig(id,data){if(!data)return;const im=new Image();im.onload=()=>{$(id).getContext('2d').drawImage(im,0,0,$(id).clientWidth,116)};im.src=data}
restoreSig('sigDriver',saved.sigDriver);restoreSig('sigChecked',saved.sigChecked);
document.addEventListener('input',saveDraft);document.addEventListener('change',saveDraft);
function clearSig(id){const c=$(id);c.getContext('2d').clearRect(0,0,c.width,c.height);saveDraft()}
const sig=id=>$(id).toDataURL('image/png');
const selected=name=>document.querySelector(`input[name="${name}"]:checked`)?.value||'';
// Master PDF is A4 612x792 pt. Coordinates below are measured from the exact 2x render
// of FORM P2H(1).pdf (1224x1584 px), using top-left pixel coordinates.
const X=x=>x/2, Y=y=>792-y/2;
function textAt(page,font,text,x,y,size=8,align='left',maxWidth=180){if(text===undefined||text===null||String(text).trim()==='')return;let s=String(text);const fs=size;const w=font.widthOfTextAtSize(s,fs);let xx=X(x);if(align==='center')xx-=w/2;else if(align==='right')xx-=w;const safeMax=X(maxWidth);if(w>safeMax&&safeMax>0){while(s.length>3&&font.widthOfTextAtSize(s,fs)>safeMax)s=s.slice(0,-1);s=s.trimEnd()+'…';xx=X(x)-(align==='center'?font.widthOfTextAtSize(s,fs)/2:align==='right'?font.widthOfTextAtSize(s,fs):0)}page.drawText(s,{x:xx,y:Y(y),size:fs,font,color:PDFLib.rgb(.06,.08,.07)});}
function checkAt(page,x,y){const c=PDFLib.rgb(.04,.13,.08);page.drawLine({start:{x:X(x-5),y:Y(y+3)},end:{x:X(x-1),y:Y(y+7)},thickness:1.45,color:c});page.drawLine({start:{x:X(x-1),y:Y(y+7)},end:{x:X(x+8),y:Y(y-5)},thickness:1.45,color:c});}
function drawSig(page,data,box){if(!data)return;return fetch(data).then(r=>r.arrayBuffer()).then(bytes=>page.doc.embedPng(bytes)).then(img=>{const pad=3;page.drawImage(img,{x:X(box.x+pad),y:Y(box.y+box.h-pad),width:X(box.w-pad*2),height:X(box.h-pad*2)});});}
function dateText(){const d=v('date');return d?new Date(d+'T00:00:00').toLocaleDateString('id-ID') : '';}
let pdfLibPromise=null;
async function loadPDFLib(){
 if(window.PDFLib)return;
 if(pdfLibPromise)return pdfLibPromise;
 const sources=[
  './pdf-lib.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',
  'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js'
 ];
 pdfLibPromise=(async()=>{
  const errors=[];
  for(const src of sources){
   try{
    await new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.src=src;
     script.async=true;
     script.crossOrigin='anonymous';
     script.onload=()=>window.PDFLib?resolve():reject(new Error('Library termuat tetapi PDFLib tidak ditemukan'));
     script.onerror=()=>{script.remove();reject(new Error('Gagal memuat '+src))};
     document.head.appendChild(script);
    });
    return;
   }catch(error){errors.push(error.message)}
  }
  throw new Error('Mesin PDF tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang aplikasi. Detail: '+errors.join(' | '));
 })();
 try{await pdfLibPromise}catch(error){pdfLibPromise=null;throw error}
}
async function makePDF(){
 if(!v('date')||!v('unit')||!v('driver')||!v('inspector')){alert('Tanggal, nomor unit, nama driver/pembuat, dan nama pemeriksa wajib diisi.');return}
 if(!window.PDFLib){
   $('status').textContent='Memuat mesin PDF…';
   try{await loadPDFLib()}catch(e){$('status').textContent=e.message;alert(e.message);return}
 }
 const anyTrip=Array.from({length:6},(_,i)=>i+1).filter(i=>['start','end','km1','km2','hm1','hm2','route','job','driver'].some(k=>v(`t${i}${k}`)));
 const driverRequired=Array.from({length:6},(_,i)=>i+1).filter(i=>v(`t${i}km1`)||v(`t${i}km2`)||v(`t${i}job`));
 const missing=driverRequired.filter(i=>!v(`t${i}driver`));if(missing.length){alert('Isi nama driver untuk perjalanan yang memiliki KM atau Job/Pekerjaan: '+missing.join(', '));return}
 try{
 $('status').textContent='Menyusun PDF pada master resmi DSP…';
 const response=await fetch('FORM_P2H.pdf');if(!response.ok)throw Error('File master FORM_P2H.pdf tidak ditemukan');
 const pdf=await PDFLib.PDFDocument.load(await response.arrayBuffer()),page=pdf.getPages()[0],font=await pdf.embedFont(PDFLib.StandardFonts.Helvetica),bold=await pdf.embedFont(PDFLib.StandardFonts.HelveticaBold);
 const date=dateText();
 // P2H identity row: fill only the blank value cells, centered in their respective cells.
 textAt(page,font,date,190,169,8,'center',180);textAt(page,font,v('unit'),392,169,8,'center',170);textAt(page,font,v('meter'),599,169,8,'center',200);textAt(page,font,v('location'),830,169,8,'center',145);
 if(v('shift')==='S')checkAt(page,956,166);if(v('shift')==='M')checkAt(page,992,166);
 // Surface checks: eight rows, plus oil/water leak selector in the dedicated mini-cells.
 const surfaceY=[263,288,312,342,374,404,434,462];
 surfaceY.forEach((y,i)=>{const s=selected('s'+i);if(s==='Cukup')checkAt(page,261,y);if(s==='Kurang')checkAt(page,338,y)});
 const leak=selected('leak');if(leak==='Ada')checkAt(page,261,488);if(leak==='Tidak Ada')checkAt(page,338,488);
 // Component check columns: 11 items in middle table and 10 in right table.
 const midY=[263,288,312,336,361,385,410,434,462,511,567];
 midY.forEach((y,i)=>{const s=selected('c'+i);if(s==='Baik')checkAt(page,611,y);if(s==='Tidak Baik')checkAt(page,676,y)});
 const rightY=[263,288,312,336,361,385,410,434,470,493];
 rightY.forEach((y,i)=>{const s=selected('c'+(i+11));if(s==='Baik')checkAt(page,907,y);if(s==='Tidak Baik')checkAt(page,972,y)});
 // Fuel and P2H sign-off / condition note.
 textAt(page,font,v('fuelMeter'),155,576,8,'center',125);textAt(page,font,v('fuelLiter'),292,576,8,'center',110);
 textAt(page,font,v('driver'),155,638,8,'center',125);textAt(page,font,v('inspector'),291,638,8,'center',115);
 // Note box: wrap into up to 3 short lines so it stays inside the original field.
 const note=v('notes');if(note){const words=note.split(/\s+/);let lines=[],line='';for(const word of words){const test=line?line+' '+word:word;if(font.widthOfTextAtSize(test,8)>X(580)){lines.push(line);line=word}else line=test}if(line)lines.push(line);lines.slice(0,4).forEach((ln,i)=>textAt(page,font,ln,390,630+i*17,8,'left',600));}
 const driverSig=await pdf.embedPng(sig('sigDriver')),inspectorSig=await pdf.embedPng(sig('sigChecked'));
 page.drawImage(driverSig,{x:X(98),y:Y(694),width:X(110),height:X(40)});
 page.drawImage(inspectorSig,{x:X(238),y:Y(694),width:X(110),height:X(40)});
 // Daily Log Book identity strip.
 textAt(page,font,date,203,873,8,'center',205);textAt(page,font,v('unit'),452,873,8,'center',205);textAt(page,font,v('location'),690,873,8,'center',205);
 if(v('shift')==='S')checkAt(page,919,870);if(v('shift')==='M')checkAt(page,980,870);
 // Six journey groups; each has two lines (Awal/Akhir). Driver cell is vertically merged per journey.
 const groupTops=[960,1014,1068,1122,1176,1230];
 for(let i=1;i<=6;i++){
  const top=groupTops[i-1],yA=top+13.5,yB=top+40.5,has=anyTrip.includes(i);
  if(!has)continue;
  textAt(page,font,v(`t${i}start`),216,yA,7.2,'center',68);textAt(page,font,v(`t${i}end`),216,yB,7.2,'center',68);
  textAt(page,font,v(`t${i}km1`),310,yA,7.2,'center',105);textAt(page,font,v(`t${i}km2`),310,yB,7.2,'center',105);
  textAt(page,font,v(`t${i}hm1`),427,yA,7.2,'center',105);textAt(page,font,v(`t${i}hm2`),427,yB,7.2,'center',105);
  // Rute dan pekerjaan dicetak pada baris Awal agar tidak menimpa garis pemisah.
  textAt(page,font,v(`t${i}route`),616,yA,7.2,'center',250);
  textAt(page,font,v(`t${i}job`),823,yA,7.2,'center',145);
  // Kolom pengemudi adalah sel gabungan; isi hanya jika ada KM atau Job/Pekerjaan.
  if(v(`t${i}km1`)||v(`t${i}km2`)||v(`t${i}job`))
   textAt(page,font,v(`t${i}driver`),953,top+27,7.2,'center',100);
 }
 // Bottom sign-off: same two names and signatures as the P2H block; do not ask for duplicate entry.
 textAt(page,font,v('driver'),265,1330,8,'center',145);textAt(page,font,v('inspector'),795,1330,8,'center',145);
 page.drawImage(driverSig,{x:X(360),y:Y(1327),width:X(110),height:X(35)});
 page.drawImage(inspectorSig,{x:X(891),y:Y(1327),width:X(110),height:X(35)});
 const out=await pdf.save(),blob=new Blob([out],{type:'application/pdf'}),filename=`DSP_P2H_${v('unit').replace(/[^a-z0-9_-]/gi,'_')}_${v('date')}.pdf`,file=new File([blob],filename,{type:'application/pdf'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 $('status').textContent='PDF berhasil dibuat dan diunduh. Untuk WhatsApp, lampirkan PDF yang sudah terunduh.';
 if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Laporan DSP P2H',text:`P2H & Log Book unit ${v('unit')} - ${date}`});$('status').textContent='Menu berbagi terbuka. Pilih WhatsApp dan tujuan pengiriman.'}catch(e){}}
 else{window.open('https://wa.me/?text='+encodeURIComponent(`Laporan DSP P2H unit ${v('unit')} tanggal ${date}. PDF sudah diunduh, silakan lampirkan file.`),'_blank')}
 }catch(e){console.error(e);$('status').textContent='Gagal membuat PDF: '+e.message;alert('Gagal membuat PDF: '+e.message)}
}
function resetForm(){if(!confirm('Hapus seluruh isian?'))return;document.querySelectorAll('input,textarea,select').forEach(e=>{if(e.type==='radio')e.checked=false;else e.value=''});$('date').value=new Date().toLocaleDateString('en-CA');['sigDriver','sigChecked'].forEach(clearSig);localStorage.removeItem('dsp-p2h-v3-draft');saveDraft()}
function updateOnline(){$('offlineBadge').textContent=navigator.onLine?'● Online':'● Offline';$('offlineBadge').style.color=navigator.onLine?'#d9eee1':'#ffe0a6'}
window.addEventListener('online',updateOnline);window.addEventListener('offline',updateOnline);updateOnline();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
