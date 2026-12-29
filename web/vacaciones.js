/* Aviso de vacaciones de Maria.
   Para cambiar las fechas, edita FIN. Pasada esa fecha el aviso deja de salir solo.
   Para quitarlo del todo, borra este archivo y la línea
   <script src="/vacaciones.js" defer></script> de cada página. */
(function () {
  var FIN = new Date(2027, 0, 25, 23, 59, 59); // 25 de enero de 2027 (enero = 0)
  if (new Date() > FIN) return;
  try { if (sessionStorage.getItem('vacacionesVisto')) return; } catch (e) {}

  var textos = {
    es: { t: '¡Estoy de vacaciones!', p1: 'Estaré de vacaciones <b>hasta el 25 de enero</b>.', p2: 'Puedes escribirme por WhatsApp y te responderé en cuanto vuelva. ¡Gracias por tu paciencia y nos vemos muy pronto!', wa: 'Escríbeme por WhatsApp', ok: 'Entendido', close: 'Cerrar', msg: 'Hola Maria, me gustaría reservar una sesión cuando vuelvas de vacaciones.' },
    en: { t: 'I’m on holiday!', p1: 'I’ll be on holiday <b>until 25 January</b>.', p2: 'You can message me on WhatsApp and I’ll reply as soon as I’m back. Thank you for your patience, see you very soon!', wa: 'Message me on WhatsApp', ok: 'Got it', close: 'Close', msg: 'Hi Maria, I’d like to book a session when you’re back from holiday.' },
    pt: { t: 'Estou de férias!', p1: 'Estarei de férias <b>até o dia 25 de janeiro</b>.', p2: 'Você pode me escrever pelo WhatsApp e eu respondo assim que voltar. Obrigada pela paciência e até muito em breve!', wa: 'Me chame no WhatsApp', ok: 'Entendi', close: 'Fechar', msg: 'Oi Maria, gostaria de agendar uma sessão quando você voltar das férias.' },
    fr: { t: 'Je suis en vacances !', p1: 'Je serai en vacances <b>jusqu’au 25 janvier</b>.', p2: 'Vous pouvez m’écrire sur WhatsApp, je vous répondrai dès mon retour. Merci pour votre patience et à très bientôt !', wa: 'M’écrire sur WhatsApp', ok: 'Compris', close: 'Fermer', msg: 'Bonjour Maria, je voudrais réserver une séance à votre retour de vacances.' },
    it: { t: 'Sono in vacanza!', p1: 'Sarò in vacanza <b>fino al 25 gennaio</b>.', p2: 'Puoi scrivermi su WhatsApp e ti risponderò appena torno. Grazie per la pazienza e a prestissimo!', wa: 'Scrivimi su WhatsApp', ok: 'Ho capito', close: 'Chiudi', msg: 'Ciao Maria, vorrei prenotare una seduta quando torni dalle vacanze.' },
    de: { t: 'Ich bin im Urlaub!', p1: 'Ich bin <b>bis zum 25. Januar</b> im Urlaub.', p2: 'Schreib mir gerne auf WhatsApp, ich antworte dir, sobald ich zurück bin. Danke für deine Geduld und bis ganz bald!', wa: 'Schreib mir auf WhatsApp', ok: 'Verstanden', close: 'Schließen', msg: 'Hallo Maria, ich möchte nach deinem Urlaub eine Sitzung buchen.' }
  };
  var lang = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
  var t = textos[lang] || textos.es;

  var css = '#vac{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(5,9,7,.72);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:vacF .3s ease}'
    + '#vac .vac-c{position:relative;width:100%;max-width:430px;max-height:calc(100vh - 40px);overflow:auto;box-sizing:border-box;background:var(--card,#16211C);border:1px solid var(--line,#25332C);border-radius:22px;padding:40px 30px 30px;text-align:center;color:var(--ink,#F1EAE3);font-family:var(--sans,"Jost",system-ui,sans-serif);box-shadow:0 24px 70px rgba(0,0,0,.5);animation:vacE .35s ease}'
    + '#vac .vac-i{font-size:42px;line-height:1;margin-bottom:12px}'
    + '#vac h2{margin:0 0 14px;font-family:var(--serif,"Cormorant Garamond",Georgia,serif);font-weight:400;font-size:32px;line-height:1.15;color:var(--ink,#F1EAE3)}'
    + '#vac p{margin:0 0 12px;font-size:16px;font-weight:300;line-height:1.6;color:var(--mute,#A9B3AD)}'
    + '#vac p b{font-weight:500;color:var(--orchid,#E6A4C2)}'
    + '#vac .vac-f{margin:6px 0 20px;font-family:var(--script,"Great Vibes",cursive);font-size:34px;line-height:1.2;color:var(--orchid,#E6A4C2)}'
    + '#vac .vac-b{display:flex;flex-direction:column;gap:10px}'
    + '#vac .vac-wa,#vac .vac-ok{display:block;border-radius:999px;padding:13px 20px;font:500 15px/1.2 var(--sans,"Jost",system-ui,sans-serif);letter-spacing:.3px;cursor:pointer;text-decoration:none;transition:opacity .2s}'
    + '#vac .vac-wa{background:var(--orchid,#E6A4C2);color:var(--plum,#3B1F2E);border:0}'
    + '#vac .vac-ok{background:none;color:var(--ink,#F1EAE3);border:1px solid var(--line,#25332C)}'
    + '#vac .vac-wa:hover,#vac .vac-ok:hover{opacity:.85}'
    + '#vac .vac-x{position:absolute;top:10px;right:14px;border:0;background:none;font-size:30px;line-height:1;color:var(--mute,#A9B3AD);cursor:pointer;padding:4px}'
    + '#vac .vac-x:hover{color:var(--ink,#F1EAE3)}'
    + '@keyframes vacF{from{opacity:0}to{opacity:1}}@keyframes vacE{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}'
    + '@media (prefers-reduced-motion:reduce){#vac,#vac .vac-c{animation:none}}';

  function mostrar() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var d = document.createElement('div');
    d.id = 'vac';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'vac-t');
    d.innerHTML = '<div class="vac-c">'
      + '<button class="vac-x" type="button" aria-label="' + t.close + '">&times;</button>'
      + '<div class="vac-i" aria-hidden="true">🌴</div>'
      + '<h2 id="vac-t">' + t.t + '</h2>'
      + '<p>' + t.p1 + '</p>'
      + '<p>' + t.p2 + '</p>'
      + '<div class="vac-f">Maria Freire</div>'
      + '<div class="vac-b">'
      + '<a class="vac-wa" target="_blank" rel="noopener" href="https://wa.me/34624336676?text=' + encodeURIComponent(t.msg) + '">' + t.wa + '</a>'
      + '<button class="vac-ok" type="button">' + t.ok + '</button>'
      + '</div></div>';
    document.body.appendChild(d);

    var antes = document.activeElement;
    function cerrar() {
      d.remove();
      document.removeEventListener('keydown', tecla);
      try { sessionStorage.setItem('vacacionesVisto', '1'); } catch (e) {}
      if (antes && antes.focus) antes.focus();
    }
    function tecla(e) { if (e.key === 'Escape') cerrar(); }
    d.querySelector('.vac-x').onclick = cerrar;
    d.querySelector('.vac-ok').onclick = cerrar;
    d.querySelector('.vac-wa').addEventListener('click', function () { setTimeout(cerrar, 0); });
    d.onclick = function (e) { if (e.target === d) cerrar(); };
    document.addEventListener('keydown', tecla);
    d.querySelector('.vac-ok').focus();
  }

  setTimeout(mostrar, 800);
})();
