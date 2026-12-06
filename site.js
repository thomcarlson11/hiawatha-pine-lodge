// Mobile menu
const m=document.querySelector('.menu'),n=document.getElementById('links');
m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>n.classList.remove('open')));
// Winter video band: load + autoplay only when motion is OK and the user hasn't asked to save data.
(function(){const v=document.querySelector('.vb-video');if(!v)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save=navigator.connection&&navigator.connection.saveData;
  if(reduce||save){v.remove();return;}
  for(const[t,k]of[['video/webm','webm'],['video/mp4','mp4']]){const s=document.createElement('source');s.src=v.dataset[k];s.type=t;v.appendChild(s);}
  v.load();const p=v.play();if(p)p.catch(()=>{});})();

/* Video tour lightbox (youtube-nocookie); the link itself is the fallback to YouTube */
(function(){const c=document.querySelector('.tour-card');if(!c)return;let lb,last;
function close(){if(!lb)return;lb.hidden=true;lb.querySelector('.lb-frame').innerHTML='';document.removeEventListener('keydown',key);if(last)last.focus()}
function key(e){if(e.key==='Escape')close()}
c.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();last=c;const id=c.dataset.yt;
if(!lb){lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Video tour');
lb.innerHTML='<div class="lb-box"><div class="lb-frame"></div><div class="lb-bar"><a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Trouble playing? Watch on YouTube</a><button type="button" class="lb-close">Close</button></div></div>';
document.body.appendChild(lb);lb.addEventListener('click',ev=>{if(ev.target===lb)close()});lb.querySelector('.lb-close').addEventListener('click',close)}
lb.querySelector('.lb-frame').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="Hiawatha Pine Lodge video tour" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
lb.hidden=false;document.addEventListener('keydown',key);lb.querySelector('.lb-close').focus()})})();
