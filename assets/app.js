document.querySelectorAll('[data-toggle]').forEach(button => {
 button.onclick = () => {
  const panel = document.getElementById(button.dataset.toggle);
  button.setAttribute('aria-expanded',panel.classList.toggle('open'));
  if(panel.classList.contains('open')) panel.querySelector('input')?.focus();
 };
});
