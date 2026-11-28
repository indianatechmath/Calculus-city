(function paint(){
let ctx=document.querySelector("#city").getContext("2d"),w=1200,h=340;ctx.canvas.width=w*2;ctx.canvas.height=h*2;ctx.scale(2,2);
let grad=ctx.createLinearGradient(0,0,0,h);["#63496a","#cc7983","#ffc694","#7f7291"].forEach((v,i)=>grad.addColorStop(i/3,v));ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function path(points,c){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill()}
ctx.fillStyle="#ffdda5";ctx.beginPath();ctx.arc(830,132,73,0,7);ctx.fill();
let seed=17;function r(){seed=seed*16807%2147483647;return seed/2147483647}
for(let j=0;j<2;j++)for(let x=-10;x<w;){let bw=18+r()*46,bh=18+r()*(j?75:52),y=239-bh;rect(x,y,bw,bh,j?"#59415f":"#926582");rect(x+4,y-5,bw*.6,5,"#795572");for(let xx=x+5;xx<x+bw-3;xx+=8)for(let yy=y+8;yy<235;yy+=10)if(r()>.58)rect(xx,yy,3,2,"#efb99b");x+=bw+4}
rect(0,237,w,103,"#796079");for(let i=0;i<430;i++)rect(r()*w,239+r()*100,4+r()*40,1+r()*2,r()>.5?"#be8992":"#564961");
path([[0,275],[280,261],[450,281],[760,340],[0,340]],"#353148");path([[0,294],[275,267],[462,286],[745,340],[700,340],[445,290],[272,271],[0,307]],"#bd8581");
function palm(x,y,size,lean){ctx.save();ctx.translate(x,y);ctx.scale(size,size);path([[-5,0],[lean-2,-91],[lean+1,-94],[5,0]],"#2c2c42");for(let k=0;k<11;k++){let ang=Math.PI*(k/10*1.35-.18),dx=Math.cos(ang)*49,dy=-Math.sin(ang)*31;ctx.beginPath();ctx.moveTo(lean,-90);ctx.quadraticCurveTo(lean+dx*.65,-106+dy,lean+dx,-78+dy);ctx.quadraticCurveTo(lean+dx*.64,-101+dy,lean,-90);ctx.fillStyle="#322d46";ctx.fill()}ctx.restore()}
palm(1070,288,2.55,8);palm(1160,296,1.8,-8);palm(454,266,.95,9);palm(501,272,.7,-7);let shade=ctx.createLinearGradient(0,0,550,0);shade.addColorStop(0,"#29263cbb");shade.addColorStop(1,"#29263c00");ctx.fillStyle=shade;ctx.fillRect(0,0,550,h)
})();
