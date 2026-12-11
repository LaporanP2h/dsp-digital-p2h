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
// V9: no external PDF library. Render the exact DSP master locally to a 240-dpi canvas,
// then wrap the resulting JPEG as a one-page Letter PDF. Works without CDN requests.
const MASTER_W=2040, MASTER_H=2640, MASTER_COORD_W=1224, SCALE=MASTER_W/MASTER_COORD_W;
let masterImagePromise=null, latestPdfBlob=null, latestPdfFile=null, latestPdfUrl=null, latestPreviewUrl=null;
function loadMasterImage(){
 if(masterImagePromise)return masterImagePromise;
 masterImagePromise=new Promise((resolve,reject)=>{
  const img=new Image();img.decoding='async';img.onload=()=>resolve(img);img.onerror=()=>{masterImagePromise=null;reject(new Error('Master latar DSP gagal dimuat. Periksa file master_bg.jpg.'))};img.src='./master_bg.jpg';
 });
 return masterImagePromise;
}
// Warm the master image while the user fills the form, so the PDF button responds faster.
loadMasterImage().catch(()=>{});
function canvasText(ctx,text,x,y,size=8,align='left',maxWidth=180,bold=false){
 if(text===undefined||text===null||String(text).trim()==='')return;
 let s=String(text),limit=maxWidth*SCALE;
 ctx.font=`${bold?'700':'400'} ${size*(240/72)}px Arial, Helvetica, sans-serif`;
 while(s.length>3&&ctx.measureText(s).width>limit){s=s.slice(0,-1)}
 if(s!==String(text).trim()&&s.length>3)s=s.trimEnd()+'…';
 ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillStyle='#101512';
 ctx.fillText(s,x*SCALE,y*SCALE,limit>0?limit:undefined);
}
function canvasCheck(ctx,x,y){
 ctx.strokeStyle='#0a2114';ctx.lineWidth=1.45*(240/72);ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
 ctx.moveTo((x-5)*SCALE,(y+3)*SCALE);ctx.lineTo((x-1)*SCALE,(y+7)*SCALE);ctx.lineTo((x+8)*SCALE,(y-5)*SCALE);ctx.stroke();
}
function loadSignature(id){return new Promise((resolve,reject)=>{const data=sig(id);if(!data||data==='data:,'){resolve(null);return}const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Tanda tangan gagal dibaca.'));im.src=data;});}
function canvasSignature(ctx,img,x,y,w,h){if(img)ctx.drawImage(img,x*SCALE,y*SCALE,w*SCALE,h*SCALE)}
function wrapText(ctx,text,x,y,size,maxWidth,lineGap,maxLines){
 if(!text)return;ctx.font=`400 ${size*(240/72)}px Arial, Helvetica, sans-serif`;ctx.fillStyle='#101512';ctx.textAlign='left';ctx.textBaseline='alphabetic';
 const words=String(text).split(/\s+/),lines=[];let line='';const limit=maxWidth*SCALE;
 for(const word of words){const test=line?line+' '+word:word;if(line&&ctx.measureText(test).width>limit){lines.push(line);line=word}else line=test}
 if(line)lines.push(line);lines.slice(0,maxLines).forEach((ln,i)=>ctx.fillText(ln,x*SCALE,(y+i*lineGap)*SCALE,limit));
}
function buildImagePdf(jpegBytes,width,height){
 const enc=new TextEncoder(),chunks=[];let length=0;const offsets=[0];
 const push=b=>{chunks.push(b);length+=b.length};const ascii=s=>enc.encode(s);
 push(ascii('%PDF-1.4\n%DSPV9\n'));
 function obj(n,parts){offsets[n]=length;push(ascii(`${n} 0 obj\n`));for(const part of parts)push(typeof part==='string'?ascii(part):part);push(ascii('\nendobj\n'))}
 obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);
 obj(2,['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
 obj(3,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>']);
 obj(4,[`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,jpegBytes,'\nendstream']);
 const stream=ascii('q\n612 0 0 792 0 0 cm\n/Im0 Do\nQ\n');
 obj(5,[`<< /Length ${stream.length} >>\nstream\n`,stream,'endstream']);
 const xref=length;let table='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)table+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
 push(ascii(table+`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`));
 const out=new Uint8Array(length);let at=0;for(const c of chunks){out.set(c,at);at+=c.length}return new Blob([out],{type:'application/pdf'});
}
function canvasToJpeg(canvas,quality=.9){return new Promise((resolve,reject)=>{if(!canvas.toBlob){try{const data=canvas.toDataURL('image/jpeg',quality),raw=atob(data.split(',')[1]),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);resolve(bytes)}catch(e){reject(e)}return}canvas.toBlob(async blob=>{if(!blob){reject(new Error('Gagal mengompres gambar dokumen.'));return}resolve(new Uint8Array(await blob.arrayBuffer()))},'image/jpeg',quality)})}
function openPdfPreview(blob,filename,canvas){
 latestPdfBlob=blob;latestPdfFile=new File([blob],filename,{type:'application/pdf'});
 if(latestPdfUrl)URL.revokeObjectURL(latestPdfUrl);latestPdfUrl=URL.createObjectURL(blob);
 const preview=$('pdfPreviewImage');if(latestPreviewUrl)URL.revokeObjectURL(latestPreviewUrl);latestPreviewUrl=canvas.toDataURL('image/jpeg',.82);preview.src=latestPreviewUrl;
 $('pdfPreviewMeta').textContent=`${filename} · ${(blob.size/1024).toFixed(0)} KB · 1 halaman Letter`;
 $('pdfPreview').hidden=false;document.body.classList.add('preview-open');
}
function closePdfPreview(){$('pdfPreview').hidden=true;document.body.classList.remove('preview-open')}
function downloadLatestPdf(){if(!latestPdfBlob)return;const a=document.createElement('a');a.href=latestPdfUrl;a.download=latestPdfFile.name;document.body.appendChild(a);a.click();a.remove();$('status').textContent='PDF diunduh. Dokumen siap dilampirkan.'}
async function shareLatestPdf(){if(!latestPdfFile)return;if(navigator.share&&navigator.canShare&&navigator.canShare({files:[latestPdfFile]})){try{await navigator.share({files:[latestPdfFile],title:'Laporan DSP P2H & Daily Log Book',text:`Unit ${v('unit')} · ${dateText()}`});$('status').textContent='Menu berbagi dibuka.'}catch(e){if(e.name!=='AbortError')$('status').textContent='Berbagi dibatalkan atau tidak tersedia. Gunakan tombol Unduh.'}}else{downloadLatestPdf();$('status').textContent='Perangkat ini belum mendukung berbagi file langsung. PDF sudah diunduh; lampirkan ke WhatsApp.'}}
function dateText(){const d=v('date');return d?new Date(d+'T00:00:00').toLocaleDateString('id-ID'):''}
async function makePDF(){
 if(!v('date')||!v('unit')||!v('driver')||!v('inspector')){alert('Tanggal, nomor unit, nama driver/pembuat, dan nama pemeriksa wajib diisi.');return}
 const anyTrip=Array.from({length:6},(_,i)=>i+1).filter(i=>['start','end','km1','km2','hm1','hm2','route','job','driver'].some(k=>v(`t${i}${k}`)));
 const driverRequired=Array.from({length:6},(_,i)=>i+1).filter(i=>v(`t${i}km1`)||v(`t${i}km2`)||v(`t${i}job`));
 const missing=driverRequired.filter(i=>!v(`t${i}driver`));if(missing.length){alert('Isi nama driver untuk perjalanan yang memiliki KM atau Job/Pekerjaan: '+missing.join(', '));return}
 const btn=$('makePdfBtn');btn.disabled=true;btn.textContent='Membuat PDF…';$('status').textContent='Menyiapkan dokumen…';
 try{
  const img=await loadMasterImage();$('status').textContent='Mengisi master DSP…';
  const canvas=document.createElement('canvas');canvas.width=MASTER_W;canvas.height=MASTER_H;const ctx=canvas.getContext('2d',{alpha:false});
  ctx.fillStyle='#fff';ctx.fillRect(0,0,MASTER_W,MASTER_H);ctx.drawImage(img,0,0,MASTER_W,MASTER_H);
  const date=dateText();
  // P2H identity values: centered in the blank cells of the official master.
  canvasText(ctx,date,281,186,8,'center',180);canvasText(ctx,v('unit'),488,186,8,'center',170);canvasText(ctx,v('meter'),727,186,8,'center',200);canvasText(ctx,v('location'),933,186,8,'center',145);
  if(v('shift')==='S')canvasCheck(ctx,1058,181);if(v('shift')==='M')canvasCheck(ctx,1098,181);
  const surfaceY=[296,324,351,385,420,455,490,520];
  surfaceY.forEach((y,i)=>{const s=selected('s'+i);if(s==='Cukup')canvasCheck(ctx,294,y);if(s==='Kurang')canvasCheck(ctx,381,y)});
  const leak=selected('leak');if(leak==='Ada')canvasCheck(ctx,318,556);if(leak==='Tidak Ada')canvasCheck(ctx,420,556);
  const midY=[296,324,351,385,420,455,490,520,556,594,638];
  midY.forEach((y,i)=>{const s=selected('c'+i);if(s==='Baik')canvasCheck(ctx,687,y);if(s==='Tidak Baik')canvasCheck(ctx,760,y)});
  const rightY=[296,324,351,385,420,455,490,520,556,594];
  rightY.forEach((y,i)=>{const s=selected('c'+(i+11));if(s==='Baik')canvasCheck(ctx,1020,y);if(s==='Tidak Baik')canvasCheck(ctx,1094,y)});
  canvasText(ctx,v('fuelMeter'),174,650,8,'center',125);canvasText(ctx,v('fuelLiter'),327,650,8,'center',110);
  canvasText(ctx,v('driver'),174,760,8,'center',125);canvasText(ctx,v('inspector'),327,760,8,'center',115);
  wrapText(ctx,v('notes'),410,720,8,700,20,4);
  const driverSig=await loadSignature('sigDriver'),inspectorSig=await loadSignature('sigChecked');
  canvasSignature(ctx,driverSig,118,704,110,48);canvasSignature(ctx,inspectorSig,272,704,110,48);
  // Daily Log Book identity fields: positions corrected to the blank cells, not the labels.
  canvasText(ctx,date,289,980,8,'center',205);canvasText(ctx,v('unit'),562,980,8,'center',205);canvasText(ctx,v('location'),836,980,8,'center',205);
  if(v('shift')==='S')canvasCheck(ctx,1010,976);if(v('shift')==='M')canvasCheck(ctx,1077,976);
  const groupTops=[1080,1140,1200,1262,1322,1382];
  for(let i=1;i<=6;i++){
   const top=groupTops[i-1],yA=top+15,yB=top+45;if(!anyTrip.includes(i))continue;
   canvasText(ctx,v(`t${i}start`),243,yA,7.2,'center',68);canvasText(ctx,v(`t${i}end`),243,yB,7.2,'center',68);
   canvasText(ctx,v(`t${i}km1`),349,yA,7.2,'center',105);canvasText(ctx,v(`t${i}km2`),349,yB,7.2,'center',105);
   canvasText(ctx,v(`t${i}hm1`),481,yA,7.2,'center',105);canvasText(ctx,v(`t${i}hm2`),481,yB,7.2,'center',105);
   canvasText(ctx,v(`t${i}route`),694,yA,7.2,'center',250);canvasText(ctx,v(`t${i}job`),925,yA,7.2,'center',145);
   if(v(`t${i}km1`)||v(`t${i}km2`)||v(`t${i}job`))canvasText(ctx,v(`t${i}driver`),1072,top+30,7.2,'center',100);
  }
  canvasText(ctx,v('driver'),296,1488,8,'center',145);canvasText(ctx,v('inspector'),896,1488,8,'center',145);
  canvasSignature(ctx,driverSig,406,1435,120,50);canvasSignature(ctx,inspectorSig,1004,1435,120,50);
  $('status').textContent='Mengompres dokumen…';const jpeg=await canvasToJpeg(canvas,.9);const blob=buildImagePdf(jpeg,MASTER_W,MASTER_H);
  const filename=`DSP_P2H_${v('unit').replace(/[^a-z0-9_-]/gi,'_')}_${v('date')}.pdf`;openPdfPreview(blob,filename,canvas);
  $('status').textContent=`PDF siap. ${(blob.size/1024).toFixed(0)} KB · Pratinjau terbuka.`;
 }catch(e){console.error(e);$('status').textContent='Gagal membuat PDF: '+e.message;alert('Gagal membuat PDF: '+e.message)}
 finally{btn.disabled=false;btn.textContent='Buat PDF & Bagikan'}
}
window.closePdfPreview=closePdfPreview;window.downloadLatestPdf=downloadLatestPdf;window.shareLatestPdf=shareLatestPdf;
function resetForm(){if(!confirm('Hapus seluruh isian?'))return;document.querySelectorAll('input,textarea,select').forEach(e=>{if(e.type==='radio')e.checked=false;else e.value=''});$('date').value=new Date().toLocaleDateString('en-CA');['sigDriver','sigChecked'].forEach(clearSig);localStorage.removeItem('dsp-p2h-v3-draft');saveDraft()}
function updateOnline(){$('offlineBadge').textContent=navigator.onLine?'● Online':'● Offline';$('offlineBadge').style.color=navigator.onLine?'#d9eee1':'#ffe0a6'}
window.addEventListener('online',updateOnline);window.addEventListener('offline',updateOnline);updateOnline();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
