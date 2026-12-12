# HGR-Assistente

## Cenário

A **HGR-Assistente** atua no setor de arquivos, apoiando a busca por prontuários de ex-pacientes de forma organizada e dinâmica.

## Público-alvo

- Ex-pacientes
- Instituições
- Profissionais e setores responsáveis pela consulta e gestão dos arquivos

## Necessidade

Realizar uma busca interativa de prontuários de maneira mais rápida e dinâmica, reduzindo o tempo gasto em consultas manualmente.

## Objetivo da assistente

Facilitar a localização de prontuários específicos de ex-pacientes por meio de uma interação simples, direta e eficiente.

## Projeto em PDF

Baixe ou visualize o documento completo do projeto: [HGR-Assistente-Projeto.pdf](./HGR-Assistente-Projeto.pdf)

## Documentação

- [Integrações e plano da consulta simulada](./docs/07-interações.md)

## Demonstração da interface

Abra `index.html` em um navegador para testar a interface responsiva da HGR-Assistente. Use os códigos fictícios `TESTE-0001`, `TESTE-0002` e `TESTE-0003`; `TESTE-9999` demonstra uma busca sem correspondência. Também é possível desmarcar a autorização simulada para ver a consulta ser negada.

As telas **Prontuários**, **Documentos** e **Administração** permitem consultar os registros de teste, pesquisar pelos identificadores fictícios e cadastrar um prontuário de demonstração com CPF, Cartão do SUS e nome da mãe. Na Administração, também é possível anexar arquivos de teste classificados como atestado médico, ficha de atendimento, resultados de exame, RG, CPF, Cartão do SUS ou comprovante de endereço. São aceitos PDF, JPG e PNG de até 10 MB por arquivo; os anexos ficam somente na memória da página e são apagados ao recarregar.

Esta demonstração funciona localmente no navegador e não se conecta ao Flowise, Ollama, a uma API ou a prontuários reais. A autorização administrativa também é apenas visual; não há login nem mecanismo de segurança. Não insira dados pessoais ou médicos reais. Para uso institucional, será necessário implementar autenticação e autorização no servidor, armazenamento seguro, auditoria e revisão das políticas de privacidade aplicáveis.
