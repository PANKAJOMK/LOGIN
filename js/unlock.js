let D;
const bytes=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function decrypt(password){
 const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(ENC.s),iterations:ENC.n,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(ENC.i)},key,bytes(ENC.c))));
}
if(typeof document!=='undefined'&&document.querySelector){
 const root=document.getElementById('r');
 root.innerHTML='<form class="lock"><img src="assets/logo.png" alt="School logo"><h2>Result Analysis 2026 – 27</h2><label>Password<input type="password" required autocomplete="current-password"></label><button>Unlock</button><p role="alert"></p></form>';
 const form=root.querySelector('form'),msg=form.querySelector('p');
 form.onsubmit=async e=>{e.preventDefault();
  if(!window.crypto||!crypto.subtle){msg.textContent='Open this site through http://localhost or HTTPS.';return}
  msg.textContent='Unlocking…';
  try{D=await decrypt(form.querySelector('input').value)}catch(x){msg.textContent='Wrong password.';return}
  start();
 };
}
