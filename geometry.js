function frameRect(iw,ih,w,h,mode){
 if(![iw,ih,w,h].every(n=>Number.isFinite(n)&&n>0))throw new Error('Invalid dimensions');
 if(!['contain','cover'].includes(mode))throw new Error('Invalid mode');
 const s=Math[mode==='cover'?'max':'min'](w/iw,h/ih);
 return {x:(w-iw*s)/2,y:(h-ih*s)/2,width:iw*s,height:ih*s};
}
if(typeof module!=='undefined')module.exports=frameRect;
