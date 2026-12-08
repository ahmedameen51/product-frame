const el=id=>document.getElementById(id);let urls=[];
el('render').onclick=async()=>{
 const files=Array.from(el('files').files);
 if(!files.length||files.length>20){el('status').textContent='Choose between 1 and 20 photos.';return;}
 el('render').disabled=true;urls.forEach(u=>URL.revokeObjectURL(u));urls=[];el('results').replaceChildren();
 const [w,h]=el('size').value.split(',').map(Number),mode=el('mode').value,bg=el('bg').value;let done=0;
 try{for(const [i,file] of files.entries()){
  const card=document.createElement('article'),title=document.createElement('strong');title.textContent=file.name;card.append(title);el('results').append(card);let src;
  try{
   if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Use PNG, JPEG or WebP.');
   if(file.size>20*1024*1024)throw Error('Maximum 20 MB per photo.');
   src=URL.createObjectURL(file);const img=new Image();img.src=src;await img.decode();
   if(img.naturalWidth*img.naturalHeight>40000000)throw Error('Maximum 40 megapixels.');
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;canvas.setAttribute('aria-label','Preview of '+file.name);
   const ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
   const r=frameRect(img.naturalWidth,img.naturalHeight,w,h,mode);ctx.drawImage(img,r.x,r.y,r.width,r.height);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Export failed.');
   const url=URL.createObjectURL(blob);urls.push(url);const a=document.createElement('a');a.href=url;a.download=`product-${i+1}-${w}x${h}.png`;a.textContent='Download PNG';card.append(canvas,a);done++;
  }catch(e){const p=document.createElement('p');p.textContent=e.message||'Could not process image.';card.append(p);}finally{if(src)URL.revokeObjectURL(src);}
 }el('status').textContent=`${done} of ${files.length} photos ready.`;}finally{el('render').disabled=false;}
};
