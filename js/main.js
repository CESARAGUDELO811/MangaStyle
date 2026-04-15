/* js/main.js */
/* This script only adds simple behaviors: password toggle and sample product add to cart */
document.addEventListener('DOMContentLoaded', function(){
  // Password toggle - any button with data-toggle attribute
  document.querySelectorAll('[data-toggle="pwd"]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = document.querySelector(btn.dataset.target);
      if(!target) return;
      if(target.type==='password'){ target.type='text'; btn.textContent='ocultar'; }
      else { target.type='password'; btn.textContent='mostrar'; }
    })
  });

  // small demo: clicking "agregar al carrito" redirect to cart page
  document.querySelectorAll('.add-cart').forEach(b=>{
    b.addEventListener('click', (e)=>{
      e.preventDefault();
      window.location.href = 'cart.html';
    })
  });
});
