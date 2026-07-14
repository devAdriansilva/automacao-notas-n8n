# 📋 Automação Inteligente de Notas Fiscais com n8n, Gemini e Telegram

Este repositório contém a arquitetura completa de uma solução de automação em produção para otimizar o fluxo de recebimento, processamento cognitivo (OCR) e relatórios executivos de Notas Fiscais.

## 🚀 Visão Geral do Projeto
A solução resolve duas grandes dores operacionais de forma 100% autónoma:
1. **Entrada e Processamento:** Elimina a digitação manual de notas fiscais capturando imagens via Telegram e processando-as com IA multimodal.
2. **Saída e Gestão:** Consolida dados em tempo real no Google Sheets e gera relatórios diários de fecho automatizados.

---

## 🛠️ Arquitetura Técnica e Fluxo de Dados

O ecossistema foi dividido em dois fluxos complementares desenvolvidos no **n8n**:

### 🔹 Fluxo A: Captura de Imagens & Extração Multimodal (Tempo Real)
1. **Gatilho:** O utilizador envia a foto de uma nota fiscal para o bot do Telegram.
2. **Processamento Cognitivo:** A imagem é enviada via API para o modelo **Google Gemini 2.5 Flash-Lite**, que realiza a análise visual (OCR) e extrai os metadados cruciais em formato estritamente JSON.
3. **Tratamento de Dados (JavaScript):** Um nó de código sanitiza e valida o JSON.
4. **Persistência:** O n8n insere uma nova linha de registo no **Google Sheets** via Conta de Serviço (Service Account).

### 🔹 Fluxo B: Inteligência e Relatórios Ativos (Agendado/Sob Procura)
1. **Gatilho Duplo:** Executa automaticamente todos os dias às 18:00 ou através do comando móvel `/relatorio` enviado via Telegram.
2. **Filtro Temporal (JavaScript):** Analisa a planilha e filtra apenas os lançamentos do dia corrente.
3. **Redação Executiva:** O **Gemini 2.5** redige uma mensagem profissional de resumo financeiro.
4. **Notificação:** O relatório é disparado num grupo privado de gestores no Telegram.

---

## 📂 Estrutura do Repositório
* `/workflows`: Ficheiros JSON dos fluxos prontos para importação no n8n.
* `/scripts`: Scripts em JavaScript utilizados para tratamento de dados nos nós de código.

---

## 🔑 Tecnologias Utilizadas
* **n8n** (Orquestração e automação de fluxos)
* **Google Gemini 2.5 Flash-Lite** (IA Multimodal e redação de relatórios)
* **Telegram Bot API** (Interface de entrada e saída de relatórios)
* **Google Sheets API** (Banco de dados e persistência)
* **JavaScript / Node.js** (Sanitização e lógica condicional)