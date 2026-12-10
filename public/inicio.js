// Roda antes da página. Fica em arquivo próprio para a política de segurança poder proibir
// qualquer script escrito dentro do HTML, que é por onde um invasor injetaria código.

// 1. Animações: respeita quem desligou no aparelho. O botão da página e ?animado mudam a escolha.
(function () {
  var escolha = null;
  try { escolha = localStorage.getItem("lebre-animacoes"); } catch (e) { /* sem armazenamento */ }
  if (/[?&]animado/.test(location.search)) escolha = "sim";
  var calmo = escolha ? escolha === "nao" : matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add(calmo ? "calmo" : "vivo");
})();

// 2. Meta Pixel e Analytics só no endereço oficial. Em teste, nada é medido e o Google não indexa.
if (location.hostname === "lebrenopaisdocha.theato.com.br") {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", "1993378672057203");
  fbq("track", "PageView");
  var g = document.createElement("script");
  g.async = true;
  g.src = "https://www.googletagmanager.com/gtag/js?id=G-HX0PZCTL56";
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", "G-HX0PZCTL56");
} else {
  var m = document.createElement("meta");
  m.name = "robots";
  m.content = "noindex,nofollow";
  document.head.appendChild(m);
}
