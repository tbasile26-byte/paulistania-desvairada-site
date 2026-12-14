// Marca a página de uma experiência como realizada quando a data já passou (horário de Brasília).
// Uso: <script src="assets/experiencia-encerrada.js" data-data="AAAA-MM-DD"></script>
(function(){
  var tag = document.currentScript;
  var data = tag && tag.getAttribute('data-data');
  if(!data) return;
  var hoje = new Date().toLocaleDateString('sv-SE', {timeZone: 'America/Sao_Paulo'});
  if(data >= hoje) return;

  var meses = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  var p = data.split('-');
  var dataTexto = (+p[2]) + ' de ' + meses[+p[1] - 1] + ' de ' + p[0];

  function aplicar(){
    document.documentElement.classList.add('experiencia-realizada');

    // Faixa no topo da página
    var main = document.querySelector('main');
    if(main && !document.getElementById('avisoRealizada')){
      var aviso = document.createElement('div');
      aviso.id = 'avisoRealizada';
      aviso.setAttribute('role', 'status');
      aviso.style.cssText = 'background:#111;color:#fff;text-align:center;padding:14px 18px;font:700 14px/1.45 Arial,Helvetica,sans-serif;';
      aviso.innerHTML = 'Esta experiência foi realizada em ' + dataTexto + '. As vendas estão encerradas. ' +
        '<a href="agenda.html" style="color:#f04b23;font-weight:900;white-space:nowrap">Ver próximas experiências →</a>';
      main.insertBefore(aviso, main.firstChild);
    }

    // Botões que levavam à área de compra passam a levar à agenda
    document.querySelectorAll('a[href="#comprar"], a[href="#bilhetes"]').forEach(function(a){
      a.href = 'agenda.html';
      a.textContent = 'Ver próximas experiências';
    });

    // Links de compra viram um aviso de vendas encerradas (preços continuam visíveis como histórico)
    document.querySelectorAll('a[href*="checkout.html"]').forEach(function(a){
      var s = document.createElement('span');
      s.className = a.className;
      s.setAttribute('aria-disabled', 'true');
      s.style.cssText = 'opacity:.55;cursor:not-allowed;pointer-events:none;';
      s.textContent = 'Vendas encerradas';
      a.replaceWith(s);
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar); else aplicar();
})();
