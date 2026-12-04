const $ = (id) => document.getElementById(id);
const fmt = (n) => '$' + n.toFixed(2);

function calc(){
  const bruto = parseFloat($('bruto').value || 0);
  const isss = Math.min(bruto * 0.03, 30);   // 3% con tope $30
  const afp  = bruto * 0.0725;               // 7.25%
  const total = isss + afp;
  const neto  = bruto - total;

  $('isss').textContent = fmt(isss);
  $('afp').textContent  = fmt(afp);
  $('total').textContent= fmt(total);
  $('neto').textContent = fmt(neto);

  popCard('card-isss');
  popCard('card-afp');
}

function popCard(id){
  const el = $(id);
  el.classList.remove('pop');
  void el.offsetWidth; // reinicia animación
  el.classList.add('pop');
}

function resetForm(){
  $('bruto').value = '';
  ['isss','afp','total','neto'].forEach(id => $(id).textContent = '$0.00');
}
