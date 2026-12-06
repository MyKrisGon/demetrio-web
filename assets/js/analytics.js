/* Google Analytics 4 de demetrio.mx (G-CNMYEMMC4N).
   Eventos que lee el tablero de la plataforma SIEMEX:
   - generate_lead  : se envía una solicitud desde el cotizador (botón "Enviar por WhatsApp")
   - whatsapp_click : cualquier otro enlace a WhatsApp del sitio
   - email_click    : enlaces a contacto@demetrio.mx
   El envío del cotizador también cuenta como conversión de Google Ads ("Solicitud cotizador demetrio.mx (WhatsApp)"). */
(function () {
  var ID = 'G-CNMYEMMC4N';
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  gtag('config', 'AW-18618722532'); // Google Ads 748-881-1629

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var lang = document.documentElement.lang || 'es';
    if (a.id === 'waSend') {
      var tipo = document.querySelector('#wizard [name="tipo"]:checked');
      var show = document.querySelector('#wizard [name="show"]:checked');
      gtag('event', 'generate_lead', {
        method: 'cotizador_whatsapp',
        lead_profile: tipo ? tipo.value : '',
        lead_type: show ? show.value : '',
        page_language: lang
      });
      gtag('event', 'conversion', { send_to: 'AW-18618722532/wgOoCIOL3MYdEOTRjK5F' });
    } else if (/wa\.me\/|api\.whatsapp\.com/.test(href)) {
      gtag('event', 'whatsapp_click', { link_location: a.closest('section,footer,header') ? (a.closest('section,footer,header').id || a.closest('section,footer,header').tagName.toLowerCase()) : '', page_language: lang });
    } else if (/^mailto:/.test(href)) {
      gtag('event', 'email_click', { page_language: lang });
    }
  }, true);
})();
