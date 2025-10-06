const startBtn=document.getElementById("start")
const stopBtn=document.getElementById("stop")
const resetBtn=document.getElementById("reset")
const timeDisplay=document.getElementById("time")

let elepsedMs=0;
let timer=null

function formatHMSd(ms){
    const totalsec=Math.floor(ms/1000);
    const h=Math.floor(totalsec/3600);
    const m=Math.floor((totalsec%3600)/60);
    const s=totalsec%60;
    const d=Math.floor((ms%1000)/100);
    return `${h}:${m}:${s}:${d}`;
}

startBtn.addEventListener('click',()=>{
  if(timer!==null)return
   timer=setInterval(()=>{
    elepsedMs+=100;
    timeDisplay.textContent=formatHMSd(elepsedMs);
   },100)
   startBtn.disabled=true;
   stopBtn.disabled=false;
   resetBtn.disabled=false;
});

stopBtn.addEventListener("click",()=>{
    if (timer !==null){
        clearInterval(timer)
        timer=null;
    }
    startBtn.disabled=false;
    stopBtn.disabled=true;
});

resetBtn.addEventListener("click",()=>{
    if(timer !==null){
    clearInterval(timer);
    timer=null;
    }
    elepsedMs=0;
    timeDisplay.textContent="0:0:0:0"

    startBtn.disabled=false;
    stopBtn.disabled=true;
});

