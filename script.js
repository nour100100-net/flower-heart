const svgNS="http://www.w3.org/2000/svg", g=document.getElementById("flowers"), heart=document.getElementById("heart");
const path=document.querySelector(".organ"), len=path.getTotalLength();
function flower(x,y,s=1,i=0){
  const f=document.createElementNS(svgNS,"g"); f.classList.add("flower"); f.style.animationDelay=(i%13)*-0.17+"s"; f.setAttribute("transform",`translate(${x} ${y}) scale(${s})`);
  for(let k=0;k<5;k++){const p=document.createElementNS(svgNS,"ellipse");p.setAttribute("class","petal "+(i%4===0?"alt":""));p.setAttribute("cx",0);p.setAttribute("cy",-7);p.setAttribute("rx",5.5);p.setAttribute("ry",10);p.setAttribute("transform",`rotate(${k*72})`);f.appendChild(p)}
  const c=document.createElementNS(svgNS,"circle");c.setAttribute("class","center");c.setAttribute("r",4.2);f.appendChild(c);g.appendChild(f);
}
for(let i=0;i<260;i++){const p=path.getPointAtLength((i/260)*len);flower(p.x+(Math.random()-.5)*13,p.y+(Math.random()-.5)*13,.48+Math.random()*.34,i)}
for(let i=0;i<150;i++){const x=220+Math.random()*460,y=260+Math.random()*420;const inside=((x-450)**2/300**2+(y-470)**2/280**2<1);if(inside)flower(x,y,.38+Math.random()*.25,i+300)}
const anatomy=document.getElementById("anatomy"); anatomy.classList.add("pulse");
heart.addEventListener("pointerdown",()=>{anatomy.classList.remove("pulse");void anatomy.offsetWidth;anatomy.classList.add("pulse")});
