# 1. Requisitos da Assistente HGR-Assistente


A HGR-Assistente é uma assistente destinada ao setor de arquivos para localizar prontuários de ex-pacientes de forma rápida, interativa e organizada.

## 2. Problema e Publico Alvo
- É a demora é encontras os arquivos em uma sala quente empoeirada e a dificuldade em encontrar os arquivos fisicos.
- Ex-pacientes
- Instituições
- Profissionais e setores responsáveis pela consulta e gestão dos arquivos

## 3. Requisitos funcionais

| Código | Requisito |
|---|---|
| RF-01 | A assistente deve permitir que o usuário informe dados para localizar um prontuário. |
| RF-02 | A assistente deve realizar uma busca interativa com base nas informações fornecidas. |
| RF-03 | A assistente deve apresentar os resultados encontrados de forma clara e organizada. |
| RF-04 | A assistente deve informar quando não encontrar correspondência para os dados informados. |
| RF-05 | A assistente deve orientar o usuário a corrigir ou complementar os dados da busca. |
| RF-06 | A assistente deve facilitar o acesso às informações do prontuário permitido ao usuário. |

## 4. Requisitos não funcionais

| Código | Requisito |
|---|---|
| RNF-01 | A busca deve ser rápida e apresentar respostas em um tempo adequado ao uso institucional. |
| RNF-02 | A interface deve ser simples e utilizar linguagem clara. |
| RNF-03 | A assistente deve proteger dados pessoais e informações médicas. |
| RNF-04 | O acesso deve respeitar as permissões dos usuários e das instituições. |
| RNF-05 | Os dados devem ser registrados e consultados de acordo com as regras de segurança aplicáveis. |
| RNF-06 | A solução deve ser organizada para permitir manutenção e futuras melhorias. |

## 5. Prioridade (moscow)

- login
- cadastro de usuario 
- relatorio 
- Busca de Protuario pelo nome de paciente
- Proteção dos dados
- Filtros por datas de atendimento
- Tipos de documentos
- Periodo de internação
- Historicos de pesquisa
- Indicação da localização fisica ou digital do arquivo

## 6. escopo: dentro e fora

## 6.1. Dentro do Escopo
- Cadastro e organização dos prontuários médicos dos pacientes.
- Busca de prontuários por nome, CPF ou número de registro.
- Localização rápida de arquivos físicos e digitais.
- Consulta de informações básicas para identificação dos prontuários.
- Pesquisa por data de atendimento, internação e alta hospitalar.
- Classificação dos documentos por paciente e período.
- Controle de acesso para funcionários autorizados.
- Recuperação de informações de documentos digitalizados.
- Interface simples e intuitiva para facilitar a utilização pelos funcionários.

## 6.2 Fora do Escopo

- Realização de diagnósticos médicos.
- Prescrição de medicamentos e tratamentos.
- Substituição do trabalho dos profissionais de saúde.
- Alteração automática das informações dos prontuários.
- Atendimento médico aos pacientes.
- Gerenciamento de consultas e agendamentos médicos.
- Integração com outros hospitais ou sistemas externos nesta primeira versão.
- Digitalização física de todo o arquivo documental do hospital.
- Disponibilização pública de dados e prontuários dos pacientes.

## 7. Limitações 

- Disponibilidade de equipamentos: Dependência de computadores, scanners e outros equipamentos adequados para utilização do sistema.
- Digitalização dos documentos: Parte dos prontuários encontra-se em formato físico, sendo necessário digitalizar e organizar os documentos para facilitar a busca eletrônica.
- Qualidade das informações: Documentos antigos, ilegíveis, incompletos ou com dados incorretos poderão dificultar a identificação dos prontuários.
- Conexão com a internet: Caso o sistema dependa de acesso à internet, possíveis falhas de conexão poderão comprometer sua utilização.
- Recursos financeiros: A implantação poderá depender da disponibilidade de recursos para aquisição de equipamentos, softwares e manutenção.
- Capacitação dos funcionários: Os colaboradores precisarão receber orientações e treinamento para utilizar corretamente o assistente.
- Segurança e privacidade: O acesso aos prontuários deverá ser restrito aos funcionários autorizados, respeitando a LGPD e garantindo a proteção das informações dos pacientes.
- Limitações da inteligência artificial: O assistente poderá apresentar dificuldades para interpretar documentos manuscritos, informações incompletas ou arquivos com baixa qualidade de digitalização.

## 8. Criterios de sucesso

- Rapidez na localização: O assistente deverá reduzir o tempo necessário para localizar os prontuários médicos em comparação com a busca manual.
- Precisão nas pesquisas: Apresentar resultados corretos de acordo com os dados informados, como nome do paciente, CPF ou número de registro.
- Facilidade de utilização: Possuir uma interface simples, intuitiva e de fácil compreensão para os funcionários.
- Organização dos documentos: Permitir melhor classificação, identificação e armazenamento dos prontuários médicos.
- Segurança das informações: Garantir que somente funcionários autorizados tenham acesso aos dados dos pacientes.
- Recuperação eficiente: Permitir encontrar documentos digitalizados e identificar a localização de prontuários físicos.
- Redução de erros: Diminuir problemas relacionados à troca, perda ou dificuldade de identificação dos prontuários.
- Satisfação dos usuários: Obter avaliações positivas dos funcionários que utilizarem o assistente no desempenho de suas atividades.