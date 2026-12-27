document.querySelectorAll('[data-toggle]').forEach(button => {
 button.onclick = () => {
  const panel = document.getElementById(button.dataset.toggle);
  button.setAttribute('aria-expanded',panel.classList.toggle('open'));
  if(panel.classList.contains('open')) panel.querySelector('input')?.focus();
 };
});
const carousel = document.querySelector('.hero-carousel');
if (carousel) {
 const slides = [...carousel.querySelectorAll('.hero-slide')];
 const dots = [...carousel.querySelectorAll('[data-slide]')];
 let current = 0, timer;
 function show(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide,i) => { slide.classList.toggle('is-active',i===current); slide.setAttribute('aria-hidden',String(i!==current)); slide.inert = i!==current; });
  dots.forEach((dot,i) => { dot.classList.toggle('is-active',i===current); if(i===current) dot.setAttribute('aria-current','true'); else dot.removeAttribute('aria-current'); });
 }
 function start() { clearInterval(timer); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer=setInterval(()=>show(current+1),5000); }
 carousel.querySelector('[data-prev]').addEventListener('click',()=>{show(current-1);start()});
 carousel.querySelector('[data-next]').addEventListener('click',()=>{show(current+1);start()});
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start()}));
 carousel.addEventListener('mouseenter',()=>clearInterval(timer));
 carousel.addEventListener('mouseleave',start);
 carousel.addEventListener('focusin',()=>clearInterval(timer));
 carousel.addEventListener('focusout',event=>{if(!carousel.contains(event.relatedTarget))start()});
 start();
}
