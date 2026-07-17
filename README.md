# 📑 Automação Inteligente de Notas Fiscais com n8n, Gemini e Telegram (MVP Custo Zero)

Este repositório contém a arquitetura completa de uma solução de automação em produção desenvolvida de forma modular para otimizar o fluxo de recebimento, processamento cognitivo (OCR) de cabeçalhos e relatórios executivos de Notas Fiscais. 

A solução foi desenhada para resolver um problema real de logística e gestão, transformando um processo manual ineficiente em inteligência de negócios sem gerar custos de software.

---

## 🎯 O Cenário e o Desafio Real
No supermercado onde atuo, a gestão identificou a necessidade de monitorar diariamente o volume financeiro de mercadorias recebidas. Contudo, devido a limitações de equipamentos e pessoal, o registro inicial era feito manualmente com papel e caneta. A etapa posterior — que seria o lançamento em planilhas eletrônicas para totalização e acompanhamento — frequentemente não acontecia por falta de tempo. O resultado era um acúmulo de papéis burocráticos sem valor estratégico real.

## 🛠️ A Solução Criada & Delimitação de Escopo
Para solucionar a dor operacional **sem gerar custos com licenças de software**, foi desenvolvido um MVP focado estritamente na captura prática de informações essenciais de **cabeçalho** das notas. 

> ⚠️ **Nota de Escopo:** O sistema **não** realiza a leitura, tratamento ou lançamento dos itens (produtos) constantes nas notas nos sistemas internos. O foco total está na consolidação gerencial de dados macro (dados de cabeçalho).

### Dados Capturados do Cabeçalho:
* Data de Recebimento
* Número da Nota Fiscal
* CNPJ e Nome do Fornecedor
* Valor Total do Documento

---

## 🛠️ Arquitetura Técnica e Fluxo de Dados

O ecossistema foi dividido de maneira modular em dois fluxos complementares desenvolvidos no n8n:

### 🔹 Fluxo A: Captura de Imagens & Extração Multimodal (Tempo Real)
* **Gatilho (Interface Móvel):** O conferente tira uma foto da nota fiscal recebida e envia para o bot privado do Telegram.
* **Processamento Cognitivo:** A imagem é enviada via API para o modelo **Google Gemini Flash-Lite-latest**, que realiza a análise visual (OCR) e extrai estritamente os metadados do cabeçalho em formato JSON.
* **Lógica Antiduplicidade & Tratamento (JavaScript):** Um nó de código valida o JSON e verifica dinamicamente se o número da nota e o fornecedor já constam no banco de dados. Se a nota for repetida, o fluxo bloqueia o cadastro e notifica o usuário; se for inédita, o fluxo prossegue.
* **Persistência:** O n8n realiza o *insert* dos dados na planilha do Google Sheets via Conta de Serviço (Service Account).

### 🔹 Fluxo B: Inteligência e Relatórios Ativos (Sob Demanda)
* **Gatilho de Comando:** Escuta o comando móvel `/relatorio` enviado pelos gestores no Telegram.
* **Higienização e Cálculo (JavaScript):** Um algoritmo robusto percorre as linhas da planilha, realiza o tratamento defensivo de dados (*data cleansing*) corrigindo variações de pontuação decimal (padrões americanos e brasileiros de string) para a soma correta dos centavos, além de sanitizar os nomes dos fornecedores para evitar quebras de caractere na API de chat.
* **Notificação Executiva:** Dispara o relatório consolidado contendo a quantidade de notas recebidas e o volume financeiro total do dia diretamente no chat de gestão do Telegram.

---

## 📂 Estrutura do Repositório

* `/workflows`: Ficheiros JSON dos fluxos prontos para importação no n8n.
* `/scripts`: Scripts em JavaScript utilizados para tratamento de dados, regras de negócio e sanitização nos nós de código.

---

## 🔑 Tecnologias e Conceitos Utilizados

* **n8n (Self-Hosted):** Orquestração e automação de fluxos em ambiente próprio.
* **Google Gemini Flash-Lite-latest** IA Multimodal para extração de dados visuais.
* **Telegram Bot API:** Interface móvel de entrada de dados e saída de relatórios.
* **Google Sheets API:** Persistência de dados e repositório de registros.
* **JavaScript (ES6+):** Manipulação de arrays, expressões regulares (Regex) e lógica condicional defensiva.
* **Engenharia de Software:** Decomposição de problemas, pensamento modular e implementação com **Custo Zero**.

---

## 🚀 Próximas Versões (Roadmap)
O projeto foi desenhado para ser incremental. Nas próximas iterações, planejo expandir a extração de outras informações contidas nos cabeçalhos dos documentos, enriquecendo a base de dados para permitir análises preditivas e relatórios ainda mais profundos sobre o fluxo de mercadorias.
