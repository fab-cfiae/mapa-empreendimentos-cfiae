/* V2.3: a lista de links no SVG é a única fonte de cobertura.
 * PB usa a listagem oficial com a seção Paraíba; substituir pelo URL individual quando confirmado.
 * Não há cadastro de imóveis nem estimativas de quantidade de empreendimentos.
 */
(() => {
 'use strict';
 const links = [...document.querySelectorAll('#mapa .state-link')];
 const buttons = [...document.querySelectorAll('.region-filter')];
 const $ = id => document.getElementById(id);
 let selected = 'TODAS';
 function apply(region) {
   selected = region;
   for(const a of links) {
     const path = a.querySelector('path');
     const matches = region==='TODAS'||a.dataset.region===region;
     path.classList.toggle('region-selected',region!=='TODAS'&&matches);
     path.classList.toggle('region-muted',!matches);
     a.classList.toggle('is-filtered',!matches);
     a.setAttribute('tabindex',matches?'0':'-1');
     if(matches) a.removeAttribute('aria-disabled'); else a.setAttribute('aria-disabled','true');
   }
   for(const b of buttons) {
     const on = b.dataset.region===region;
     b.classList.toggle('active',on); b.setAttribute('aria-pressed',String(on));
   }
 }
 for(const b of buttons) b.addEventListener('click',()=>apply(b.dataset.region===selected?'TODAS':b.dataset.region));
 for(const a of links) a.addEventListener('click',e=>{if(a.classList.contains('is-filtered')) e.preventDefault();});
 $('btn-reset').addEventListener('click',()=>apply('TODAS'));
 apply('TODAS');
})();
