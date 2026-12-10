const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const assembly = document.querySelector('.assembly');
const hero = document.querySelector('.hero');
const orbit = document.querySelector('.orbit');
if ('IntersectionObserver' in window) {
  document.body.classList.add('motion');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    }
  }, {threshold: .08});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
let pending = false;
function update() {
  pending = false;
  const top = assembly.getBoundingClientRect().top;
  const offset = Math.min(1, Math.max(0, (top / innerHeight - .12) / .86));
  assembly.style.setProperty('--build', reduced.matches ? 0 : offset);
}
function schedule() {
  if (!pending) { pending = true; requestAnimationFrame(update); }
}
addEventListener('scroll', schedule, {passive:true});
addEventListener('resize', schedule);
update();
hero.addEventListener('pointermove', e => {
  if (reduced.matches || e.pointerType === 'touch') return;
  const rect = hero.getBoundingClientRect();
  orbit.style.setProperty('--tx', ((e.clientX/rect.width-.5)*12)+'deg');
  orbit.style.setProperty('--ty', ((.5-(e.clientY-rect.top)/rect.height)*10)+'deg');
});
hero.addEventListener('pointerleave', () => orbit.removeAttribute('style'));
document.querySelectorAll('[data-color]').forEach(button => button.onclick = () => {
  document.querySelector('#sample').dataset.theme = button.dataset.color;
  document.querySelectorAll('[data-color]').forEach(el => el.setAttribute('aria-pressed',el===button));
});
document.querySelector('#run').onclick = () => {
  const result = document.querySelector('#result');
  result.textContent = 'Результат  [' + [3,1,2].sort((a,b)=>a-b).join(', ') + ']';
  if (!reduced.matches) result.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380});
};
