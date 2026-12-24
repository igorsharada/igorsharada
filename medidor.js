// Medidor de visitas (GoatCounter). Sem cookie e sem dado pessoal.
// CODIGO é o começo do endereço do painel: CODIGO.goatcounter.com. Vazio = desligado.
(() => {
  const CODIGO = 'igorsharada';
  if (!CODIGO) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${CODIGO}.goatcounter.com/count`;
  document.head.append(s);
  window.medir = (nome) => window.goatcounter?.count?.({ path: nome, title: nome, event: true });
  document.addEventListener('click', (e) => {
    const el = e.target.closest?.('[data-medir]');
    if (el) window.medir(el.dataset.medir);
  });
})();
