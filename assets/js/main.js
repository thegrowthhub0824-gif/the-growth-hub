
document.addEventListener("DOMContentLoaded",()=>{

  // Smooth scroll for all links
  document.querySelectorAll("a[href^='#']").forEach(link=>{
    link.addEventListener("click",function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior:"smooth"
      });
    });
  });

  // Floating particles
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  let particlesArray = [];
  for(let i=0;i<60;i++){
    particlesArray.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height,
      size:Math.random()*3+1,
      vx:Math.random()*0.6-0.3,
      vy:Math.random()*0.6-0.3
    });
  }

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArray.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>canvas.width) p.vx*=-1;
      if(p.y<0||p.y>canvas.height) p.vy*=-1;
      ctx.fillStyle="#4da3ff88";
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();

});
