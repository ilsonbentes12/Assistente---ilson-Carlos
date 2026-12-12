
 # Tencologia HGR da Assistente
 # - 1. Abordagem escolhida
 - Abordagem híbrida: utiliza regras para solicitações previsíveis e IA para interpretar perguntas e orientar o usuário.
 - As regras organizam a pesquisa de prontuários e documentos.
 - A IA auxilia nas dúvidas que não seguem um padrão fixo.

 # - 2. Plataforma e modelo
 - Plataforma: Flowise, para criar e organizar os fluxos do assistente.
 - Modelo: Ollama, para executar um modelo de linguagem localmente.
 - Base de conhecimento: documentos autorizados, organizados para consulta por RAG.
 - Nos testes, serão utilizados apenas dados fictícios.

 # - 3. Comparação das opções
 - Opção A — Flowise + Ollama: permite criar fluxos e utilizar IA localmente. Pode oferecer maior controle sobre os dados, mas exige computador adequado e configuração técnica.
 - Opção B — Botpress: permite criar assistentes visualmente e integrar modelos de IA. É mais simples para montar uma demonstração, mas o plano gratuito possui limites e é necessário avaliar o tratamento dos dados.
 - Utilidade: as duas opções permitem desenvolver um assistente de atendimento e pesquisa.
 - Custo: Flowise + Ollama exige infraestrutura local; Botpress possui limites e possíveis custos conforme o uso.
 - Riscos: ambas precisam de testes, controle de acesso e prevenção de respostas incorretas.
- Privacidade: a execução local pode reduzir o envio de dados a serviços externos; no Botpress, é necessário verificar as condições de armazenamento e processamento.

 # - 4. Justificativa
 - Escolhemos Flowise + Ollama com abordagem híbrida porque permite organizar os fluxos e utilizar IA em ambiente local.
 - A solução poderá auxiliar os servidores a localizar prontuários e documentos com mais agilidade.
 - O assistente será apenas uma ferramenta de apoio e não substituirá a autorização dos responsáveis pelo acesso aos prontuários.

 # - 5. Canais previstos
 - Chat da própria plataforma para testes e demonstrações.
 - Computadores do setor de arquivo para uso dos servidores autorizados, após avaliação e aprovação institucional.
 - Outros canais poderão ser avaliados futuramente, conforme a necessidade e a autorização do hospital.

 # - 6. Riscos e como reduzir
 - Respostas incorretas: consultar documentos autorizados, testar o assistente e encaminhar dúvidas a um servidor.
 - Acesso indevido: permitir consultas somente a pessoas autorizadas.
 - Exposição de dados pessoais: utilizar dados fictícios nos testes e seguir as regras da LGPD.
 - Falha no sistema: manter o atendimento pelo setor responsável e realizar testes periódicos.
 - Perda de informações: estabelecer cópias de segurança e permissões de acesso