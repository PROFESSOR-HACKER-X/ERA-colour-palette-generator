let palette=[],locked=[false,false,false,false,false];
function hslToHex(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();}
function textOn(hex){const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);return (0.299*r+0.587*g+0.114*b)>150?'#0b0e11':'#f0f4f8';}
function generate(){const mode=document.getElementById('harmony').value,base=Math.random()*360;let hues;
 if(mode==='analogous')hues=[-40,-20,0,20,40].map(o=>base+o);
 else if(mode==='complementary')hues=[base,base+25,base+180,base+205,base+160];
 else if(mode==='triadic')hues=[base,base+120,base+240,base+60,base+180];
 else if(mode==='mono')hues=[base,base,base,base,base];
 else hues=Array.from({length:5},()=>Math.random()*360);
 const lights=mode==='mono'?[18,34,50,66,82]:hues.map(()=>42+Math.random()*22);
 palette=hues.map((h,i)=>locked[i]&&palette[i]?palette[i]:hslToHex(h,55+Math.random()*30,lights[i]));render();}
function render(){document.getElementById('palette').innerHTML=palette.map((hex,i)=>'<div class="swatch" data-i="'+i+'" style="background:'+hex+';color:'+textOn(hex)+'"><b>'+hex+'</b><button data-lock="'+i+'">'+(locked[i]?'★ Locked':'Lock')+'</button></div>').join('');
 document.querySelectorAll('.swatch').forEach(el=>el.onclick=async e=>{if(e.target.dataset.lock!==undefined)return;const hex=palette[+el.dataset.i];try{await navigator.clipboard.writeText(hex);}catch(err){}document.getElementById('msg').textContent='✓ Copied '+hex;});
 document.querySelectorAll('[data-lock]').forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.lock;locked[i]=!locked[i];render();});}
document.getElementById('genBtn').onclick=generate;
document.getElementById('harmony').onchange=generate;
document.getElementById('copyAllBtn').onclick=async()=>{try{await navigator.clipboard.writeText(palette.join(', '));document.getElementById('msg').textContent='✓ Copied all: '+palette.join(', ');}catch(e){document.getElementById('msg').textContent=palette.join(', ');}};
addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='SELECT'){e.preventDefault();generate();}});
generate();
