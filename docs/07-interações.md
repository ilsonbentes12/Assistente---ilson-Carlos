# Interações do Assistente

## 1. Integrações previstas

- **API de consulta:** localizar prontuários e documentos hospitalares autorizados.
- **Banco de dados:** armazenar informações fictícias para testes e consultas.
- **Base de conhecimento:** utilizar documentos autorizados para responder dúvidas dos usuários.
- **Flowise e Ollama:** conectar os fluxos de atendimento ao modelo de IA local.
- **Atendimento humano:** encaminhar solicitações não resolvidas pelo assistente.

## 2. Primeira integração a implementar

A primeira integração será a consulta simulada de prontuários hospitalares.

- **Plataforma:** Flowise.
- **Modelo de IA:** Ollama.
- **Entrada:** número fictício do prontuário.
- **Processamento:** o Flowise valida a entrada e consulta a base fictícia.
- **Saída:** status da consulta e disponibilidade simulada do documento.
- **Restrição:** os testes devem utilizar exclusivamente dados fictícios.

### Fluxo previsto

1. O usuário envia o número do prontuário e o tipo de documento.
2. O Flowise valida os campos e chama a consulta simulada.
3. A base fictícia confirma se o prontuário existe.
4. O Ollama organiza a resposta em linguagem clara.
5. A resposta é exibida ao usuário com o status da consulta.

## 3. Dados enviados e recebidos

Os dados de comunicação devem usar JSON e não devem conter informações reais de pacientes.

### Requisição

```json
{
  "prontuario": "TESTE-0001",
  "tipo_documento": "prontuario",
  "solicitacao": "Consultar disponibilidade",
  "usuario_autorizado": true
}
```

### Resposta encontrada

```json
{
  "identificacao": "TESTE-0001",
  "status": "localizado",
  "documento_disponivel": true,
  "mensagem": "O prontuário fictício foi localizado."
}
```

### Resposta não encontrada

```json
{
  "identificacao": "TESTE-9999",
  "status": "nao_localizado",
  "documento_disponivel": false,
  "mensagem": "Não foi possível localizar o prontuário com os dados informados."
}
```

## 4. Plano B quando ocorrer falha

| Situação | Resposta do assistente |
|---|---|
| Documento não encontrado | Solicitar a conferência do número e do tipo de documento informados. |
| Falha na consulta | Informar que não foi possível consultar o documento naquele momento. |
| Falha de conexão | Solicitar que o usuário tente novamente. |
| Falha na IA | Retornar uma resposta baseada diretamente no status recebido pela base fictícia. |
| Falha não resolvida | Encaminhar a solicitação para atendimento humano. |

As respostas alternativas não devem inventar a existência de prontuários, documentos ou liberações.

## 5. Segurança e privacidade

- Usar somente dados fictícios durante os testes.
- Permitir consultas apenas a usuários autenticados e autorizados.
- Não registrar ou exibir dados sensíveis além dos necessários à demonstração.
- Aplicar autenticação e controle de acesso nas integrações.
- Evitar o envio de informações reais a serviços externos.
- Restringir o uso do Ollama e da base fictícia ao ambiente de teste.
- Seguir a LGPD e as políticas de autorização institucionais.
- O assistente deve apoiar o processo e não substituir a autorização dos responsáveis pelo acesso aos prontuários.

## 6. Critérios de teste

- Um número válido de teste deve retornar `status: localizado`.
- Um número inexistente deve retornar `status: nao_localizado`.
- Campos vazios ou inválidos devem solicitar a correção dos dados.
- Consulta sem autorização deve ser negada.
- Falha simulada da base deve ativar o Plano B.
- Falha simulada do Ollama deve usar a resposta alternativa.
- Nenhum dado real deve ser utilizado nos testes.

## 7. Status da implementação

| Item | Situação | Observação |
|---|---|---|
| Planejamento das integrações | Concluído | As integrações previstas e o Plano B estão documentados. |
| Plataforma principal | Definida | Flowise será utilizado para organizar o fluxo. |
| Modelo de IA | Definido | Ollama será utilizado em ambiente local. |
| Primeira integração | Pendente | Consulta simulada de prontuários ainda não foi implementada. |
| Contrato da API fictícia | Pendente | O formato JSON está definido, mas os serviços ainda não foram criados. |
| Comunicação Flowise + Ollama | Pendente | Ainda aguarda configuração e conexão. |
| Base de dados fictícia | Pendente | Os dados de teste ainda precisam ser cadastrados em uma base local. |
| Autenticação e controle de acesso | Pendente | A regra foi definida, mas ainda não possui implementação. |
| Testes de consulta | Pendente | Falta validar os casos localizado, não localizado e falha. |
| Atendimento humano | Pendente | Falta definir o canal e o processo de encaminhamento. |

### Próximas ações

1. Criar o aplicativo demonstrativo da consulta simulada.
2. Cadastrar registros fictícios para os testes.
3. Configurar o fluxo no Flowise.
4. Conectar o Ollama ao fluxo.
5. Implementar autenticação mínima para usuários autorizados.
6. Executar os testes definidos neste documento.
7. Registrar os resultados e corrigir as falhas encontradas.

**Situação atual:** planejamento concluído e implementação pendente.