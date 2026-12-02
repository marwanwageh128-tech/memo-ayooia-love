const $=id=>document.getElementById(id);
const normalize=s=>s.replace(/[^0-9]/g,"");
function unlock(){
  const entered=normalize($("password").value);
  if(entered==="4122004"){
    $("lockScreen").classList.add("hidden");
    $("bloomScreen").classList.remove("hidden");
    $("error").textContent="";
    petals(55);
    setTimeout(()=>{
      $("bloomScreen").classList.add("hidden");
      $("mainSite").classList.remove("hidden");
      window.scrollTo(0,0);
      petals(40);
      startCounter();
    },4800);
  }else{
    $("error").textContent="التاريخ مش مظبوط، جربي تاني يا Ayooia ♡";
    $("password").value="";
    $("password").focus();
  }
}
$("unlockBtn").addEventListener("click",unlock);
$("password").addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});
$("openEnvelope").addEventListener("click",()=>{
  $("introScreen").classList.add("hidden");
  $("mainSite").classList.remove("hidden");
  window.scrollTo(0,0); petals(35); startCounter();
});
function petals(n){
  const host=document.querySelector(".petals");
  for(let i=0;i<n;i++){
    const p=document.createElement("span");
    p.className="petal";
    p.style.left=Math.random()*100+"%";
    p.style.width=(8+Math.random()*10)+"px";
    p.style.height=(12+Math.random()*14)+"px";
    p.style.animationDuration=(5+Math.random()*7)+"s";
    p.style.animationDelay=(Math.random()*1.8)+"s";
    p.style.transform="rotate("+(Math.random()*360)+"deg)";
    host.appendChild(p);
    setTimeout(()=>p.remove(),15000);
  }
}
function startCounter(){
  const start=new Date(2026,3,1,0,0,0);
  function tick(){
    let diff=Math.max(0,Date.now()-start.getTime());
    const days=Math.floor(diff/86400000),hours=Math.floor(diff/3600000)%24,minutes=Math.floor(diff/60000)%60;
    $("days").textContent=days;$("hours").textContent=hours;$("minutes").textContent=minutes;
  }tick();setInterval(tick,60000);
}
const loveButtonSound = new Audio("assets/love-button-sound.m4a");
loveButtonSound.preload = "auto";
$("surpriseBtn").addEventListener("click",()=>{
  $("surprise").classList.toggle("hidden");
  petals(45);
  loveButtonSound.currentTime = 0;
  loveButtonSound.play().catch(()=>{});
});
