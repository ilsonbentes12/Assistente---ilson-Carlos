# - Fluxos do HGR Assistente.

# - 1. Intents principais.
- Localizar prontuários e documentos hospitalares.
- Consultar informações sobre solicitações.
- Orientar sobre os procedimentos necessários.
- Encaminhar o usuário para atendimento humano.

# - 2. Fluxo principal.
- Cumprimentar o usuário e identificar sua necessidade.
- Identificar o tipo de documento solicitado.
- Solicitar os dados necessários para a pesquisa.
- Verificar as informações disponíveis.
- Informar o resultado ou encaminhar a solicitação ao setor responsável.
- Confirmar se o usuário precisa de mais alguma orientação.

# - 3. Fluxos alternativos.
- Sem número de prontuário: solicitar os dados disponíveis para identificação.
- Solicitação por terceiros: orientar sobre a necessidade de autorização.
- Documento não localizado: informar que não foi encontrado com os dados fornecidos e oferecer encaminhamento.

# - 4. Tratamento de falhas.
- Não entendeu: pedir que o usuário reformule a solicitação.
- Dados incompletos: solicitar somente a informação que estiver faltando.
- Sistema indisponível: informar que a pesquisa não pode ser realizada naquele momento.
- Falhas repetidas: oferecer atendimento humano.

# - 5. Handoff para atendimento humano.
- Encaminhar quando o usuário solicitar ou quando o assistente não conseguir resolver.
- Enviar ao atendente o resumo da conversa e os dados necessários.
- Informar ao usuário que o atendimento será transferido.
- O atendente continua a conversa sem precisar solicitar novamente todas as informações.

# - 6. Mensagens-chave.
- Boas-vindas: “Olá! Sou o HGR Assistente. Como posso ajudar?”
- Pesquisa: “Estou realizando a busca nos arquivos disponíveis.”
- Localização: “Prontuário localizado com sucesso.”
- Não localização: “Não encontrei resultado com os dados informados.”
- Encaminhamento: “Vou encaminhar seu atendimento para a equipe responsável.”
- Encerramento: “Obrigado por utilizar o HGR Assistente!”
# - 7. Diagrama do fluxo.

- Início → identificação da necessidade → coleta dos dados → pesquisa.
- Resultado encontrado → informar o resultado → encerrar.
- Resultado não encontrado ou falha → oferecer nova tentativa ou atendimento humano.
- Atendimento humano → enviar o contexto da conversa → continuidade do atendimento.
