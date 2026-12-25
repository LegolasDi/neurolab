(function setupInstall(){
 const display=window.matchMedia('(display-mode: standalone)')
 let pending=null,installed=false,opening=false,ready=false
 const ua=navigator.userAgent
 const platform=/huawei|harmonyos|huaweibrowser/i.test(ua)?'huawei':/android/i.test(ua)?'android':/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'apple':'desktop'
 const byId=id=>document.getElementById(id)
 const running=()=>installed||display.matches||navigator.standalone===true||(document.referrer||'').startsWith('android-app://')
 function update(){
   if(!ready)return
   const btn=byId('homeInstall')
   btn.hidden=running()
   btn.disabled=opening
   btn.textContent=pending?'Установить':platform==='desktop'?'Как установить':'На главный экран'
   byId('nativeInstall').hidden=!pending||running()
   if(running()&&byId('installHelp').open)byId('installHelp').close()
 }
 window.addEventListener('beforeinstallprompt',e=>{
   if(running())return
   e.preventDefault()
   pending=e
   update()
 })
 window.addEventListener('appinstalled',()=>{installed=true;pending=null;update()})
 if(display.addEventListener)display.addEventListener('change',update)
 function instructions(message=''){
   const d=byId('installHelp')
   byId('installStatus').textContent=message
   if(typeof d.showModal==='function'){if(!d.open)d.showModal()}
   else d.setAttribute('open','')
 }
 async function install(){
   if(opening||running())return
   if(!pending)return instructions()
   const event=pending
   pending=null
   opening=true
   const dialog=byId('installHelp')
   if(dialog.open)dialog.close()
   update()
   try{
     const result=await event.prompt()
     const choice=result||await event.userChoice
     if(choice?.outcome==='dismissed'&&!running())instructions('Установка отменена. Можно повторить её через меню браузера.')
     else if(choice?.outcome==='accepted'&&!running())instructions('Запрос принят. Проверьте появление значка в списке приложений и на рабочем экране.')
   }catch{
     if(!running())instructions('Браузер не открыл системное окно. Попробуйте через его меню.')
   }finally{opening=false;update()}
 }
 document.addEventListener('DOMContentLoaded',()=>{
   ready=true
   if('serviceWorker' in navigator && location.protocol==='https:'){
     navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})
   }
   byId('homeInstall').onclick=byId('nativeInstall').onclick=install
   const d=byId('installHelp')
   byId('closeInstall').onclick=()=>typeof d.close==='function'?d.close():d.removeAttribute('open')
   d.onclick=e=>{if(e.target===d)byId('closeInstall').click()}
   byId('help-'+platform).open=true
   const link=byId('installLink')
   link.value=new URL('./',location.href).href
   byId('copyInstall').onclick=async()=>{
     try{await navigator.clipboard.writeText(link.value);byId('installStatus').textContent='Ссылка скопирована.'}
     catch{link.focus();link.select();link.setSelectionRange(0,link.value.length);byId('installStatus').textContent='Скопируйте выделенный адрес вручную.'}
   }
   update()
 })
})();