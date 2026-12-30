(()=>{const n=document.querySelector('.nav'),m=document.getElementById('menu');
const fit=()=>{n.classList.remove('compact');if(innerWidth>980){const a=n.querySelector('.acts').getBoundingClientRect(),r=n.getBoundingClientRect(),k=m.getBoundingClientRect(),l=n.querySelector('.logo').getBoundingClientRect(),rtl=document.documentElement.dir==='rtl';
if(n.scrollWidth>n.clientWidth+1||(rtl?(a.left<r.left||k.left<a.right||l.left<k.right):(a.right>r.right||k.right>a.left||k.left<l.right)))n.classList.add('compact')}};
addEventListener('resize',fit);addEventListener('load',fit);document.fonts&&document.fonts.ready.then(fit);
let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(fit,60)}).observe(m,{subtree:true,childList:true,characterData:true});})();
