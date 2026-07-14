// 1. Pega todas as notas lidas do Google Sheets
const notas = $input.all();

// 2. Define a data de hoje formatada em DD/MM/AAAA (padrão da planilha)
const hojeStr = new Date().toLocaleDateString('pt-BR');

// 3. Filtra apenas as notas que foram recebidas no dia de hoje
const notasDeHoje = notas.filter(item => {
  const dataTexto = item.json["Data de Recebimento"]; 
  return dataTexto === hojeStr;
});

// 4. Se não houver notas no dia de hoje, avisa o fluxo
if (notasDeHoje.length === 0) {
  return [{ json: { semNotas: true, quantidade: 0, somaTotal: "0.00", listaNotas: "Nenhuma nota fiscal foi lançada hoje." } }];
}

// 5. Calcula o resumo do dia (Soma total e quantidade)
let somaTotal = 0;
let listaFormatada = "";

notasDeHoje.forEach(nota => {
  const valor = parseFloat(nota.json["Valor Total"]) || 0;
  somaTotal += valor;
  listaFormatada += `• *Nota nº ${nota.json["Número da Nota"]}* | Fornecedor: ${nota.json["Fornecedor"]} | Valor: R$ ${valor.toFixed(2)}\n`;
});

return [{
  json: {
    semNotas: false,
    quantidade: notasDeHoje.length,
    somaTotal: somaTotal.toFixed(2),
    listaNotas: listaFormatada
  }
}];