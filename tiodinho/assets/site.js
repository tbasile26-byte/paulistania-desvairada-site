
(function(){
 const t=document.querySelector('.mobile-toggle'),m=document.querySelector('.menu'); if(t&&m)t.addEventListener('click',()=>{m.classList.toggle('open');t.setAttribute('aria-expanded',m.classList.contains('open'))});
 const form=document.getElementById('mailingForm'); if(form) form.addEventListener('submit',async e=>{e.preventDefault();const s=document.getElementById('mailingStatus'),b=form.querySelector('button');b.disabled=true;s.textContent='Enviando...';const d=Object.fromEntries(new FormData(form).entries());try{await fetch('https://script.google.com/macros/s/AKfycbx-MNgoT6LdavOZ9CiY4MnoBAYWab8KUnQAQVdGggbZOXaKkqOa4FpTVwhurwIGgp1aHQ/exec',{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...d,tipo_formulario:'mailing',origem:'Site - Tio Dinho'})});s.textContent='Cadastro realizado. Você passa a receber nossas novidades.';form.reset()}catch(err){s.textContent='Não foi possível enviar agora. Fale com a gente pelo WhatsApp.'}finally{b.disabled=false}});
 const footerLinks=document.querySelector('.site-footer .footer-links');
 if(footerLinks&&!footerLinks.querySelector('a[href="politica-de-reservas.html"]')){
  const politica=document.createElement('a');
  politica.href='politica-de-reservas.html';
  politica.textContent='Política de Reservas e Compras';
  const instagram=footerLinks.querySelector('a[href*="instagram.com"]');
  if(instagram) footerLinks.insertBefore(politica,instagram);
  else footerLinks.appendChild(politica);
 }
 const navActions=document.querySelector('.nav-actions');
 if(navActions&&!navActions.querySelector('a[href="encomendas-natal.html"]')){
  const order=document.createElement('div');order.className='reserve-stack reserve-order';
  order.innerHTML='<a class="btn" href="encomendas-natal.html">Encomendas</a><span class="reserve-note">Natal e Ano Novo</span>';
  navActions.insertBefore(order,navActions.querySelector('.mobile-toggle'));
 }
 const mobileReserve=document.querySelector('.mobile-reserve-bar');
 if(mobileReserve&&!mobileReserve.querySelector('a[href="encomendas-natal.html"]')){
  const orderMobile=document.createElement('a');orderMobile.href='encomendas-natal.html';orderMobile.innerHTML='Encomendas<small>Natal e Ano Novo</small>';mobileReserve.appendChild(orderMobile);mobileReserve.style.gridTemplateColumns='repeat(3,1fr)';
 }
 const siteScript=[...document.scripts].find(script=>/\/assets\/site\.js(?:\?|$)/.test(script.src));
 const assetBase=siteScript?siteScript.src.replace(/site\.js(?:\?.*)?$/,''):'assets/';
 const chatbotStyle=document.createElement('link');chatbotStyle.rel='stylesheet';chatbotStyle.href=assetBase+'chatbot.css';document.head.appendChild(chatbotStyle);
 const chatbotData=document.createElement('script');chatbotData.src=assetBase+'chatbot-data.js';chatbotData.onload=()=>{const chatbot=document.createElement('script');chatbot.src=assetBase+'chatbot.js';document.body.appendChild(chatbot)};document.body.appendChild(chatbotData); const gaConsent=localStorage.getItem('cca_analytics_consent');
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){dataLayer.push(arguments)};
 gtag('consent','default',{analytics_storage:gaConsent==='granted'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 const gaScript=document.createElement('script');gaScript.async=true;gaScript.src='https://www.googletagmanager.com/gtag/js?id=G-38K2VVYPJR';document.head.appendChild(gaScript);
 gtag('js',new Date());gtag('config','G-38K2VVYPJR',{anonymize_ip:true});
 /* Pixel da Meta (Cozinha Cultura e Arte, 41896646533267319): só carrega com consentimento e repete pedido_registrado. */ (function(){if(window.__ccaMeta)return;window.__ccaMeta=true;const PID='41896646533267319';const load=()=>{if(window.fbq)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',PID);fbq('track','PageView')};if(localStorage.getItem('cca_analytics_consent')==='granted')load();document.addEventListener('click',e=>{if(e.target&&e.target.dataset&&e.target.dataset.ga==='accept')load()});const g=window.gtag;window.gtag=function(){try{if(arguments[0]==='event'&&arguments[1]==='pedido_registrado'&&window.fbq){const p=Object.assign({},arguments[2]||{});fbq('trackCustom','pedido_registrado',p);fbq('track','Lead',p.value?{value:Number(p.value),currency:p.currency||'BRL',content_name:p.tipo||''}:{content_name:p.tipo||''})}}catch(err){}return g.apply(this,arguments)}})();
 if(!gaConsent){const banner=document.createElement('div');banner.setAttribute('role','dialog');banner.setAttribute('aria-label','Preferências de privacidade');banner.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:680px;margin:auto;padding:18px;background:#211310;color:#fff;border:1px solid #c79b58;border-radius:8px;font:14px/1.5 Arial,sans-serif;box-shadow:0 8px 30px #0008';banner.innerHTML='<strong>Privacidade e cookies</strong><p style="margin:8px 0 14px">Usamos o Google Analytics e o pixel da Meta para entender a visitação, medir reservas e melhorar o site e os nossos anúncios. Você pode aceitar ou recusar esses cookies de medição.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button data-ga="accept" style="padding:9px 14px;border:0;border-radius:4px;background:#d6ad68;color:#211310;font-weight:700;cursor:pointer">Aceitar medição</button><button data-ga="reject" style="padding:9px 14px;border:1px solid #d6ad68;border-radius:4px;background:transparent;color:#fff;cursor:pointer">Recusar</button></div>';document.body.appendChild(banner);banner.addEventListener('click',e=>{const choice=e.target.dataset.ga;if(!choice)return;const granted=choice==='accept';localStorage.setItem('cca_analytics_consent',granted?'granted':'denied');gtag('consent','update',{analytics_storage:granted?'granted':'denied'});banner.remove()})} const track=(eventName,params={})=>gtag('event',eventName,{...params,page_path:location.pathname});
 document.addEventListener('click',e=>{const el=e.target.closest('a,button');if(!el)return;const href=el.href||el.dataset.href||'';const label=(el.textContent||el.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,100);if(/wa\.me|whatsapp/i.test(href))track('whatsapp_click',{link_text:label,link_url:href});if(/reserv|comprar|checkout/i.test(label+' '+href))track('begin_checkout',{link_text:label,link_url:href});if(/instagram\.com/i.test(href))track('social_click',{social_network:'instagram',link_url:href});if(/cielolink|cielo\.com/i.test(href)||['cardPayBtn','payCard','cieloBtn'].includes(el.id))track('escolha_pagamento',{metodo:'cartao',link_text:label});if(['choosePix','copyPix'].includes(el.id))track('escolha_pagamento',{metodo:'pix',link_text:label})});
 document.addEventListener('submit',e=>{if(e.target.id==='mailingForm')track('generate_lead',{form_name:'mailing'})},true);
})();
