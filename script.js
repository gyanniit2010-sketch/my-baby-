const lid = document.querySelector('.lid');
const giftBox = document.getElementById('giftBox');
const btn = document.getElementById('openBtn');
const floatingR = document.getElementById('floatingRangoli');
const loveLetters = document.getElementById('loveLetters');
const leavesContainer = document.getElementById('leaves');
const music = document.getElementById('music');
const fireCanvas = document.getElementById('fire');
const ctx = fireCanvas.getContext('2d');
fireCanvas.width = window.innerWidth;
fireCanvas.height = window.innerHeight;

/* Hearts */
const heartContainer = document.getElementById("hearts");
setInterval(()=>{
  const h = document.createElement("span");
  h.innerHTML = "💖";
  h.style.left = Math.random()*100+"vw";
  h.style.fontSize = 10+Math.random()*20+"px";
  h.style.animationDuration = 4+Math.random()*3+"s";
  heartContainer.appendChild(h);
  setTimeout(()=>h.remove(),7000);
},200);

/* Sparks / Fire */
let sparks=[];
function createSpark(){for(let i=0;i<8;i++){
  sparks.push({x:window.innerWidth/2,y:window.innerHeight/2,vx:Math.random()*6-3,vy:Math.random()*-5-2,life:100,color:`hsl(${Math.random()*360},100%,60%)`});
}}
function drawFire(){
  requestAnimationFrame(drawFire);
  ctx.fillStyle="rgba(0,0,0,0.1)";
  ctx.fillRect(0,0,fireCanvas.width,fireCanvas.height);
  sparks.forEach((s,i)=>{
    ctx.beginPath();
    ctx.arc(s.x,s.y,3,0,Math.PI*2);
    ctx.fillStyle=s.color;
    ctx.fill();
    s.x+=s.vx;
    s.y+=s.vy;
    s.vy+=0.1;
    s.life--;
    if(s.life<=0) sparks.splice(i,1);
  });
}
drawFire();

/* Button click */
btn.addEventListener('click',()=>{
  // Shake box
  let shake=0;
  const shakeInterval=setInterval(()=>{
    giftBox.style.transform=`rotateX(0deg) rotateZ(${Math.sin(shake)*10}deg)`;
    shake+=0.3;
    if(shake>6.3){clearInterval(shakeInterval);}
  },50);

  // Lid open + music + sparks
  setTimeout(()=>{
    lid.style.transform="rotateX(-150deg)";
    btn.style.display="none";
    music.play();
    giftBox.style.filter="brightness(1.4)";
    createSpark();
    setInterval(createSpark,300);

    // I Love U letters emerge from box
    const text="I Love U";
    let idx=0;
    const interval=setInterval(()=>{
      const span=document.createElement("span");
      span.textContent=text[idx];
      span.style.left=(window.innerWidth/2 - 30 + idx*40)+"px";
      span.style.top=(window.innerHeight/2 - 50)+"px";
      loveLetters.appendChild(span);
      // Animate upwards
      let topPos = window.innerHeight/2 - 50;
      const upInterval = setInterval(()=>{
        if(topPos>window.innerHeight - 150){
          clearInterval(upInterval);
        }else{
          topPos+=2;
          span.style.top=topPos+"px";
          span.style.opacity=1;
        }
      },20);
      idx++;
      if(idx>=text.length) clearInterval(interval);
    },300);

    // Floating Rangoli above box
    for(let i=0;i<8;i++){
      const span=document.createElement("span");
      span.textContent="Rangoli";
      span.style.left=Math.random()*window.innerWidth+"px";
      span.style.top=(window.innerHeight/2 - 200 + Math.random()*100)+"px";
      span.style.animationDuration=5+Math.random()*5+"s";
      floatingR.appendChild(span);
      setTimeout(()=>span.remove(),15000);
    }

    // Falling leaves with Rangoli
    setInterval(()=>{
      const leaf=document.createElement("span");
      leaf.textContent="Rangoli";
      leaf.style.left=Math.random()*window.innerWidth+"px";
      leaf.style.fontSize=12+Math.random()*12+"px";
      leaf.style.animationDuration=5+Math.random()*5+"s";
      leavesContainer.appendChild(leaf);
      setTimeout(()=>leaf.remove(),7000);
    },300);
  },700);
});
