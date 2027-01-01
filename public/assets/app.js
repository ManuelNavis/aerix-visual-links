'use strict';
const dialog=document.querySelector('#share-dialog');
const input=document.querySelector('#share-url');
const status=document.querySelector('#status');
const pageUrl=()=>{const u=new URL(location.href);u.search='';u.hash='';return u.href;};
document.querySelector('#share').addEventListener('click',async()=>{
  const url=pageUrl();
  if(navigator.share && /^https?:/.test(url)){
    try{await navigator.share({title:'Aerix Visual',text:'Photo · Vidéo · Drone · Design en Guadeloupe',url});return;}
    catch(error){if(error.name==='AbortError')return;}
  }
  input.value=url;status.textContent='';dialog.showModal();input.select();
});
document.querySelector('#copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(input.value);status.textContent='Lien copié !';}
  catch{input.select();status.textContent='Sélectionnez puis copiez le lien manuellement.';}
});
document.querySelector('#close').addEventListener('click',()=>dialog.close());
