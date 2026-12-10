Integrações do assistente
  # - Interações do Assistente

- ## - 1. Integrações previstas

- API de consulta: permitirá localizar prontuários e documentos hospitalares autorizados.
- Banco de dados: armazenará informações fictícias para testes e consultas.
- Base de conhecimento: utilizará documentos autorizados para responder às dúvidas dos usuários.
- Integração com Flowise e Ollama: permitirá conectar os fluxos de atendimento ao modelo de IA.
- Atendimento humano: permitirá encaminhar solicitações que não forem resolvidas pelo assistente.

- ## - 2. Primeira integração a implementar

- Integração escolhida: consulta simulada de prontuários hospitalares.
- Ferramenta: Flowise para organizar o fluxo de consulta e Ollama para processar as respostas.
- Funcionamento: o usuário informa o número do prontuário e o assistente realiza uma busca na base de dados de testes.
- Resultado: o assistente informa se o prontuário foi localizado e apresenta o status da consulta.
- Nos testes, serão utilizados apenas dados fictícios.

- ## - 3. Dados enviados e recebidos

- Dados enviados: número fictício do prontuário, tipo de documento e solicitação do usuário.
- Dados recebidos: identificação simulada, status do prontuário e disponibilidade do documento.
- Formato: os dados poderão ser organizados em JSON para facilitar a comunicação entre os sistemas.
- As informações serão utilizadas apenas para demonstrar o funcionamento da integração.

- ## - 4. Plano B quando falhar

- Falha na consulta: informar que não foi possível localizar o documento naquele momento.
- Falha na conexão: solicitar que o usuário tente novamente.
- Documento não encontrado: orientar a conferência dos dados informados.
- Falha na IA: apresentar uma resposta alternativa baseada nas informações disponíveis.
- Problemas não resolvidos: encaminhar a solicitação para atendimento humano.

- ## - 5. Segurança e privacidade

- Utilizar somente dados fictícios durante os testes.
- Permitir consultas apenas a usuários autorizados.
- Proteger informações pessoais e documentos hospitalares.
- Utilizar autenticação e controle de acesso nas integrações.
- Seguir as normas da LGPD.
- O assistente será uma ferramenta de apoio e não substituirá a autorização dos responsáveis pelo acesso aos prontuários.

- ## - 6. Status da implementação

- Planejamento das integrações: definido.
- Plataforma principal: Flowise.
- Modelo de IA: Ollama.
- Primeira integração: consulta simulada de prontuários.
- Situação atual: integração planejada, aguardando implementação e testes.
- Próxima etapa: configurar a comunicação entre o Flowise, o Ollama e a base de dados fictícia.