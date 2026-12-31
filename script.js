const NS="http://www.w3.org/2000/svg";
const flowers=document.getElementById("flowers");
function flower(x,y,s,i){
 const g=document.createElementNS(NS,"g");
 g.setAttribute("class","flower");
 g.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})`);
 g.style.animationDelay=`-${(i%18)*.12}s`;
 for(let k=0;k<6;k++){
  const p=document.createElementNS(NS,"ellipse");
  p.setAttribute("class","petal");
  p.setAttribute("cx",0);p.setAttribute("cy",-8);p.setAttribute("rx",6);p.setAttribute("ry",11);
  p.setAttribute("transform",`rotate(${k*60})`);
  g.appendChild(p);
 }
 const c=document.createElementNS(NS,"circle");
 c.setAttribute("class","core");c.setAttribute("r",4.2);g.appendChild(c);
 flowers.appendChild(g);
}
function insideHeart(x,y){
 const top=Math.max(0,Math.min(1,(y-145)/745));
 const half=165+420*Math.pow(top,.72);
 const cx=500;
 return Math.abs(x-cx)<half*(.92-.18*top)+35;
}
let n=0;
for(let y=170;y<875;y+=23){
 for(let x=145;x<855;x+=23){
  const j=(Math.sin(x*12.9898+y*78.233)*43758.5453)%1;
  const r=Math.abs(j);
  if(r>.58 && insideHeart(x,y)){
   flower(x+(r-.5)*13,y+(r-.5)*13,.34+r*.28,n++);
  }
 }
}
for(let i=0;i<150;i++){
 const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random());
 const x=500+250*r*Math.cos(a),y=500+320*r*Math.sin(a);
 if(insideHeart(x,y))flower(x,y,.32+Math.random()*.3,n++);
}
