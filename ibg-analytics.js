window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
document.addEventListener('click', function (e) {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const name = ['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(a.hostname) ? 'WhatsApp' :
    a.hasAttribute('download') || /\.pdf$/i.test(a.pathname) ? 'Clic descarga' : '';
  if (name) window.va('event', {name, data:{pagina:location.pathname, recurso:name === 'WhatsApp' ? 'WhatsApp' : a.pathname.split('/').pop()}});
}, true);
