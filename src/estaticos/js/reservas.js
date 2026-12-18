/* Datas e resumo da reserva: datas mínimas, saída depois da entrada, capacidade da suíte,
   preenchimento a partir da busca da página inicial e estimativa de valor
   (usada também como "value" do evento generate_lead no GA4). */
(() => {
  'use strict';

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const somarDias = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const lerData = (v) => { const [a, m, d] = (v || '').split('-').map(Number); return a ? new Date(a, m - 1, d) : null; };
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);

  // Entrada mínima hoje; saída mínima um dia depois da entrada.
  function ligarDatas(entrada, saida) {
    if (!entrada || !saida) return;
    entrada.min = iso(hoje);
    const ajustar = () => {
      const e = lerData(entrada.value);
      saida.min = iso(somarDias(e || hoje, 1));
      if (e && saida.value && lerData(saida.value) <= e) saida.value = iso(somarDias(e, 2));
    };
    entrada.addEventListener('change', ajustar);
    ajustar();
  }

  // Busca da página inicial
  const busca = document.querySelector('form.busca');
  if (busca) {
    ligarDatas(busca.entrada, busca.saida);
    busca.addEventListener('submit', (ev) => {
      if (!busca.checkValidity()) { ev.preventDefault(); busca.reportValidity(); }
    });
  }

  const form = document.querySelector('form[data-formulario="reserva"]');
  if (!form) return;
  const { entrada, saida, adultos, criancas, suite } = form;
  ligarDatas(entrada, saida);

  // Preenche com o que veio da busca ou do botão "Reservar esta suíte".
  const q = new URLSearchParams(location.search);
  if (q.get('entrada') && lerData(q.get('entrada')) >= hoje) entrada.value = q.get('entrada');
  entrada.dispatchEvent(new Event('change'));
  if (q.get('saida') && lerData(q.get('saida')) > lerData(entrada.value)) saida.value = q.get('saida');
  if (q.get('adultos') && [...adultos.options].some((o) => o.value === q.get('adultos'))) adultos.value = q.get('adultos');
  if (q.get('suite') && [...suite.options].some((o) => o.value === q.get('suite'))) suite.value = q.get('suite');

  const saida$ = (k) => document.querySelector(`[data-resumo="${k}"]`);
  const dinheiro = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  function atualizar() {
    const opcao = suite.selectedOptions[0];
    const preco = Number(opcao.dataset.preco);
    const capacidade = Number(opcao.dataset.pessoas);
    const pessoas = Number(adultos.value) + Number(criancas.value);
    const e = lerData(entrada.value);
    const s = lerData(saida.value);
    const noites = e && s ? Math.round((s - e) / 86400000) : 0;

    suite.setCustomValidity(pessoas > capacidade ? `Esta suíte recebe até ${capacidade} pessoas. Escolha outra ou ajuste os hóspedes.` : '');
    saida.setCustomValidity(e && s && noites < 1 ? 'A saída precisa ser depois da entrada.' : '');

    saida$('suite').textContent = opcao.value ? opcao.textContent.split(' (')[0] : 'Sem preferência';
    saida$('hospedes').textContent = `${adultos.value} adulto${adultos.value === '1' ? '' : 's'}${criancas.value !== '0' ? ` e ${criancas.value} criança${criancas.value === '1' ? '' : 's'}` : ''}`;
    saida$('periodo').textContent = noites > 0
      ? `${e.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })} a ${s.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })} · ${noites} noite${noites === 1 ? '' : 's'}`
      : 'Escolha as datas';
    const total = noites > 0 ? noites * preco : 0;
    saida$('total').textContent = total ? `${opcao.value ? '' : 'a partir de '}${dinheiro(total)}` : '—';
    if (total) form.dataset.valor = String(total); else delete form.dataset.valor;
  }

  form.addEventListener('input', atualizar);
  form.addEventListener('change', atualizar);
  form.addEventListener('reset', () => setTimeout(atualizar));
  atualizar();
})();
