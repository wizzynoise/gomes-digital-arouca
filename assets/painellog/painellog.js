/* Página /painellog: scroll suave (Lenis) e animações (GSAP + ScrollTrigger), servidos localmente. */
(function () {
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vistas = document.querySelectorAll("[data-vista]");
  var passos = document.querySelectorAll("[data-passo]");
  var pontos = document.querySelectorAll(".pl-pontos i");
  var atual = -1, escrevendo = null;

  function escrever() {
    var alvo = document.getElementById("texto-pesquisa");
    if (!alvo) return;
    var texto = "MDF 19";
    clearInterval(escrevendo);
    if (reduzido) { alvo.textContent = texto; return; }
    alvo.textContent = "";
    var i = 0;
    escrevendo = setInterval(function () {
      alvo.textContent = texto.slice(0, ++i);
      if (i >= texto.length) clearInterval(escrevendo);
    }, 110);
  }

  function mostrar(n) {
    if (n === atual) return;
    atual = n;
    vistas.forEach(function (v) { v.classList.toggle("ativa", +v.dataset.vista === n); });
    passos.forEach(function (p) { p.classList.toggle("ativo", +p.dataset.passo === n); });
    pontos.forEach(function (p, i) { p.classList.toggle("ativo", i === n); });
    if (n === 0) escrever();
  }
  if (vistas.length) mostrar(0);

  /* contador do cartão do hero: o HTML já mostra o valor final */
  var conta = document.querySelector("[data-conta]");

  function porScroll() {
    /* troca de ecrã sem GSAP (movimento reduzido ou bibliotecas indisponíveis) */
    var tick = false;
    function escolher() {
      tick = false;
      var movel = window.innerWidth <= 900;
      var centro = window.innerHeight * (movel ? 0.8 : 0.55), melhor = null, dist = 1e9;
      passos.forEach(function (p) {
        var r = p.getBoundingClientRect();
        var d = movel ? Math.abs(r.top - centro) : Math.abs(r.top + r.height / 2 - centro);
        if (d < dist) { dist = d; melhor = p; }
      });
      if (melhor) mostrar(+melhor.dataset.passo);
    }
    window.addEventListener("scroll", function () {
      if (!tick) { tick = true; requestAnimationFrame(escolher); }
    }, { passive: true });
    escolher();
  }

  if (!passos.length) return;
  if (!window.gsap || !window.ScrollTrigger || reduzido) { porScroll(); return; }

  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    var lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* realce suave do hero: título e cartões visíveis de imediato, sem ocultar nem atrasar a leitura */
  gsap.from(".pl-hero h1 .linha > span", { y: 8, duration: 0.55, stagger: 0.07, ease: "power2.out", clearProps: "transform" });
  gsap.from(".pl-painel", { y: -14, duration: 0.7, stagger: 0.09, ease: "power2.out", clearProps: "transform" });
  gsap.from(".pl-cartao-flutua, .pl-selo", { scale: 0.94, duration: 0.6, stagger: 0.1, ease: "power2.out", clearProps: "transform" });

  if (conta) {
    var o = { v: 0 };
    gsap.to(o, { v: +conta.dataset.conta, duration: 1.6, delay: 0.7, ease: "power3.out",
      onUpdate: function () { conta.textContent = Math.round(o.v); } });
  }

  document.querySelectorAll("[data-flutua]").forEach(function (el, i) {
    gsap.to(el, { y: "+=" + el.dataset.flutua, duration: 2.2 + i * 0.35, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.5 + i * 0.2 });
  });

  var cena = document.getElementById("cena"), pilha = document.getElementById("pilha");
  if (cena && pilha && window.matchMedia("(pointer: fine)").matches) {
    cena.addEventListener("mousemove", function (e) {
      var r = cena.getBoundingClientRect();
      gsap.to(pilha, { rotationY: (e.clientX - r.left) / r.width * 12 - 6, rotationX: 4.5 - (e.clientY - r.top) / r.height * 9, duration: 0.6, ease: "power2.out" });
    });
    cena.addEventListener("mouseleave", function () {
      gsap.to(pilha, { rotationY: 0, rotationX: 0, duration: 0.9, ease: "elastic.out(1,.5)" });
    });
  }

  gsap.to(".pl-cena", { y: 70, ease: "none", scrollTrigger: { trigger: ".pl-hero", start: "top top", end: "bottom top", scrub: true } });

  gsap.utils.toArray("[data-revela]").forEach(function (el) {
    if (el.closest(".pl-hero")) return;
    gsap.from(el, { y: 18, duration: 0.65, ease: "power2.out", clearProps: "transform", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  gsap.utils.toArray("[data-papel]").forEach(function (el, i) {
    gsap.from(el, { y: 24, rotation: +el.dataset.papel * 2.4, duration: 0.75, delay: i * 0.1, ease: "power2.out", clearProps: "transform",
      scrollTrigger: { trigger: ".pl-papelada", start: "top 78%" } });
    gsap.to(el, { y: "+=" + (7 + i * 3), duration: 2.6 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.2 + i * 0.3 });
  });

  var movel = window.matchMedia("(max-width: 900px)").matches;
  passos.forEach(function (passo) {
    ScrollTrigger.create({
      trigger: passo, start: movel ? "top 80%" : "top 55%", end: movel ? "bottom 80%" : "bottom 55%",
      onEnter: function () { mostrar(+passo.dataset.passo); },
      onEnterBack: function () { mostrar(+passo.dataset.passo); }
    });
  });
  gsap.from("#telemovel", { y: 20, rotation: -2, duration: 0.75, ease: "power2.out", clearProps: "transform",
    scrollTrigger: { trigger: ".pl-app-grid", start: "top 75%" } });
  gsap.to("#telemovel", { rotation: 1.6, ease: "none",
    scrollTrigger: { trigger: ".pl-app-grid", start: "top bottom", end: "bottom top", scrub: 1.2 } });

  gsap.from(".pl-cartao", { y: 18, duration: 0.65, stagger: 0.1, ease: "power2.out", clearProps: "transform",
    scrollTrigger: { trigger: ".pl-comecar-grid", start: "top 82%" } });
})();
