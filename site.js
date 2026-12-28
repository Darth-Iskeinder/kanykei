{
// просмотр работ крупно; без скрипта ссылки просто открывают картинку
const $=id=>document.getElementById(id),view=$('view'),pics=[...document.querySelectorAll('.pic')];
let at=0;
const show=i=>{at=(i+pics.length)%pics.length;$('big').src=pics[at].href;$('big').alt=$('cap').textContent=pics[at].querySelector('img').alt};
pics.forEach((p,i)=>p.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i);view.showModal()}));
$('prev').onclick=()=>show(at-1);
$('next').onclick=()=>show(at+1);
$('close').onclick=()=>view.close();
$('big').onclick=()=>view.close();
view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});

// стикеры: мышь, палец или стрелки
const board=$('board');let z=1;
board.querySelectorAll('img').forEach(s=>{
  let x=0,y=0,from=null;
  const move=(nx,ny)=>{ // не выпускаем за край доски
    x=Math.max(-s.offsetLeft,Math.min(board.clientWidth-s.offsetLeft-s.offsetWidth,nx));
    y=Math.max(-s.offsetTop,Math.min(board.clientHeight-s.offsetTop-s.offsetHeight,ny));
    s.style.transform=`translate(${x}px,${y}px)`};
  s.addEventListener('pointerdown',e=>{from=[e.clientX-x,e.clientY-y];s.setPointerCapture(e.pointerId);s.style.zIndex=++z});
  s.addEventListener('pointermove',e=>from&&move(e.clientX-from[0],e.clientY-from[1]));
  for(const t of['pointerup','pointercancel'])s.addEventListener(t,()=>from=null);
  s.addEventListener('keydown',e=>{const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(d){e.preventDefault();move(x+d[0],y+d[1])}});
  addEventListener('resize',()=>move(x,y));
});
}
