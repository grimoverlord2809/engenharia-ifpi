# Documentação do projeto — Biblioteca IFPI

## 1. Visão geral

Este projeto apresenta a evolução de uma solução de consulta e gerenciamento de reservas de salas da Biblioteca IFPI. A entrega combina:

- **`index.html`**: página principal do trabalho de Engenharia de Software, com a documentação das atividades de Scrum, decisões do grupo, protótipos e simulações dos testes.
- **`index2.html`**: versão final navegável do aplicativo Biblioteca IFPI, com login demonstrativo, consulta de disponibilidade, reservas, reagendamento, cancelamento e notificações.
- **`styles.css`**: estilos da página acadêmica e dos protótipos de celular apresentados no `index.html`.
- **`script.js`**: comportamento interativo da página acadêmica, persistência da equipe e execução das simulações.
- **`logo-ifpi.svg`**: identidade visual utilizada nas duas páginas.
- **`integrantes.json`**: dados auxiliares dos integrantes do trabalho.

O objetivo do trabalho foi aplicar transparência, inspeção e adaptação do Scrum no desenvolvimento de uma solução simples, compreensível e testável para reservas de salas.

---

## 2. Como executar

### Links de produção

O projeto também está publicado nos seguintes endereços:

- **Página principal e atividades:** https://ifpi-engenharia.poderdigital.xyz/
- **Aplicativo final:** https://ifpi-engenharia.poderdigital.xyz/index2.html

### Abrir diretamente

É possível abrir `index.html` ou `index2.html` pelo navegador. A página principal também possui o botão **Versão final**, que leva para `index2.html`.

### Usar um servidor local

Para evitar limitações do navegador com arquivos `file://`, é recomendado usar um servidor local na pasta do projeto:

```bash
python -m http.server 8765
```

Depois, acessar:

```text
http://localhost:8765/index.html
http://localhost:8765/index2.html
```

O servidor local é recomendado para validar carregamento de recursos, navegação e comportamento responsivo. Para testar recursos que dependem de contexto seguro, como algumas APIs de hardware, é necessário publicar a aplicação em HTTPS.

---

## 3. Linha de desenvolvimento e melhorias

### Etapa 1 — Organização do trabalho e definição do problema

O grupo definiu o cenário da Biblioteca IFPI e o problema principal: uma pessoa precisava consultar salas, entender quando um horário estava ocupado e administrar sua própria reserva.

Foram definidos os papéis do Scrum e a divisão das atividades entre os integrantes. O `index.html` foi estruturado para registrar decisões, responsabilidades, aprendizados e evidências do processo.

### Etapa 2 — Primeiro protótipo

O primeiro protótipo simulava uma consulta simples de sala e horário. O principal problema identificado foi uma resposta vazia quando o horário estava ocupado.

Esse comportamento dificultava a interpretação do resultado: a pessoa não sabia se o horário estava ocupado ou se o aplicativo tinha falhado.

### Etapa 3 — Adaptação após a inspeção

Na segunda versão do protótipo, a interface passou a informar explicitamente:

```text
Sala 1 ocupada. Escolha outro horário.
```

Essa alteração foi registrada no `index.html` como parte da comparação entre a primeira e a segunda rodada de testes.

### Etapa 4 — Priorização do Product Backlog

O trabalho passou a organizar as melhorias em histórias e prioridades, incluindo:

1. Reservar uma sala.
2. Cancelar uma reserva.
3. Receber um lembrete.
4. Consultar horários livres.
5. Reagendar uma reserva.
6. Informar conflitos de disponibilidade.

O Product Backlog possui controles para alterar a ordem dos itens. Essa ordem pode ser salva no navegador usando `localStorage`.

### Etapa 5 — Simulações de cancelamento e consistência

Foram criadas simulações com dois celulares para representar a atualização de disponibilidade depois do cancelamento. O objetivo foi verificar se uma reserva cancelada realmente liberava o horário para outra pessoa.

Também foram simulados casos de inconsistência, quando uma tela ainda exibia a reserva como ativa enquanto outra tela já mostrava o horário livre.

### Etapa 6 — Protótipo final navegável

O `index2.html` foi criado como uma versão final mais próxima de um aplicativo real. A primeira implementação tinha aparência de página web, com largura excessiva e pouca hierarquia mobile.

### Etapa 7 — Redesign mobile-first

O visual foi aprimorado para representar uma tela de celular:

- largura máxima aproximada de um dispositivo móvel;
- barra de status;
- cabeçalho compacto;
- cards de resumo;
- atalhos em grade;
- navegação inferior;
- painéis em formato de bottom sheet;
- suporte a áreas seguras com `env(safe-area-inset-bottom)`;
- metatag `viewport-fit=cover`;
- cores e espaçamentos próprios para toque.

### Etapa 8 — Melhoria dos ícones e acessibilidade

Os símbolos de texto usados inicialmente, como `⌂`, `⌕`, `▣` e `♢`, foram substituídos por ícones SVG:

- início;
- pesquisa;
- calendário;
- sino;
- informação;
- alerta;
- confirmação;
- fechar.

Os botões possuem rótulos acessíveis, `aria-label`, foco visível e estrutura compatível com leitores de tela.

### Etapa 9 — Dados diferentes por data e sala

A consulta deixou de exibir sempre os mesmos resultados. A disponibilidade agora é determinada pela combinação entre:

- data;
- sala;
- horário.

#### Disponibilidade cadastrada

| Data | Sala | 09:00 | 10:00 | 11:00 | 14:00 |
|---|---|---|---|---|---|
| 10/11/2026 | Sala 1 | Livre | Ocupado | Livre | Ocupado |
| 10/11/2026 | Sala 2 | Ocupado | Livre | Ocupado | Livre |
| 12/11/2026 | Sala 1 | Ocupado | Ocupado | Ocupado | Ocupado |
| 12/11/2026 | Sala 2 | Livre | Ocupado | Livre | Ocupado |

Quando a pessoa escolhe uma combinação diferente, o título, a quantidade de horários e as linhas de disponibilidade são atualizados.

### Etapa 10 — Estado inicial sem reserva

O aplicativo passou a iniciar sem uma reserva agendada. A tela inicial começa com:

- 0 reservas ativas;
- próximo horário vazio;
- 0 notificações;
- mensagem de que não há reserva ativa;
- botão para consultar horários.

Uma reserva só é criada depois que a pessoa escolhe data, sala e horário livre e confirma a ação.

### Etapa 11 — Notificações e erros

O sino passou a ter contador de notificações novas. São registrados avisos para:

- nova reserva;
- reserva cancelada;
- reserva reagendada;
- tentativa de reagendamento para horário ocupado;
- tentativa de agendamento em horário ocupado.

Os erros possuem diferenciação visual:

- **notificação no painel**: fundo vermelho claro, ícone de alerta e título vermelho;
- **mensagem temporária/toast**: fundo laranja claro, borda laranja e texto laranja escuro;
- **sucesso**: verde.

Quando uma sala está ocupada, o botão do horário também aparece em vermelho como **Ocupado**. Ao tocar nele, a pessoa recebe uma mensagem explicando que deve escolher outro horário.

### Etapa 12 — Reagendamento

O reagendamento utiliza a disponibilidade cadastrada para a mesma data e sala da reserva.

- Horários livres são oferecidos para troca.
- Horários ocupados também aparecem para demonstrar o caso de erro.
- Ao escolher um horário ocupado, a reserva original é mantida.
- Ao escolher um horário livre, a reserva é atualizada.
- Toda alteração gera uma notificação.

### Etapa 13 — Status do dispositivo

O aplicativo tenta exibir:

- horário atual do dispositivo;
- sinal de rede ilustrativo;
- percentual de bateria quando o navegador oferece `navigator.getBattery()`.

O percentual é atualizado quando o nível da bateria ou o estado de carregamento muda. A API de bateria não é liberada por todos os navegadores, especialmente Safari/iPhone. Quando a API não estiver disponível, o aplicativo deve usar um fallback sem inventar um percentual.

---

## 4. Documentação do `index.html`

### Finalidade

O `index.html` é o portal acadêmico do projeto. Ele não representa apenas uma tela final: ele registra o caminho de desenvolvimento e funciona como evidência das atividades de Scrum.

### Estrutura principal

#### Cabeçalho

O cabeçalho contém:

- identidade visual IFPI;
- nome Scrum Lab;
- identificação da disciplina;
- botão **Versão final**, que abre `index2.html`.

#### Navegação por abas

As abas organizam as atividades:

1. Introdução ao Scrum;
2. Papéis e eventos;
3. Product Owner;
4. Scrum Master;
5. Time Scrum;
6–10. Eventos do Scrum;
11. Product Backlog;
12. User Stories;
13. Equipe.

As abas utilizam o componente de tabs do Bootstrap 5.

#### Conteúdo das atividades

O portal documenta:

- integrantes e responsabilidades;
- rodadas de troca de papéis;
- protótipos iniciais e adaptados;
- respostas observadas nos testes;
- transparência, inspeção e adaptação;
- planejamento da Sprint;
- reunião diária;
- revisão e retrospectiva;
- Product Backlog e Sprint Backlog;
- decisões do Product Owner;
- histórias de usuário;
- critérios de aceitação;
- testes de cancelamento;
- testes de lembrete;
- testes de reagendamento;
- evidências da Definição de Pronto.

#### Protótipos de celular

O `index.html` contém protótipos visuais com a classe `.prototype-device`. Eles representam versões encenadas da aplicação dentro dos cards da documentação.

Esses protótipos possuem:

- barra de status;
- marca IFPI;
- login simulado;
- consulta de sala;
- resposta de disponibilidade;
- navegação inferior;
- modais de confirmação;
- simulações de cancelamento e reagendamento.

#### Persistência

O `script.js` usa a chave:

```text
scrum-lab-activity-data
```

São armazenados no navegador:

- nomes da equipe;
- ordem do Product Backlog.

O armazenamento é local ao navegador e não representa um banco de dados de produção.

---

## 5. Documentação do `index2.html`

### Finalidade

O `index2.html` é o protótipo final navegável da Biblioteca IFPI. Todo o CSS e JavaScript principal estão incorporados no próprio arquivo para facilitar a demonstração sem dependências de build.

### Login demonstrativo

Credenciais usadas no protótipo:

```text
Usuário: aluno
Senha: ifpi123
```

O login é apenas demonstrativo. Não há autenticação real, servidor ou banco de dados.

### Componentes da tela inicial

#### Barra de status

Exibe o horário do dispositivo, sinal ilustrativo e bateria quando disponível.

#### Cabeçalho

Contém:

- logo IFPI;
- nome da Biblioteca IFPI;
- botão do sino;
- contador de notificações;
- avatar do usuário.

#### Área de boas-vindas

Apresenta a saudação do usuário e uma mensagem de orientação para encontrar uma sala.

#### Cards de resumo

Mostram:

- reservas ativas;
- próximo horário;
- quantidade de notificações.

#### Atalhos

Os atalhos abrem os painéis de:

- consultar horários;
- minhas reservas;
- notificações;
- sobre o IFPI.

#### Próxima reserva

Quando não há reserva, mostra uma mensagem e o botão **Consultar horários**. Quando há reserva, mostra sala, data, horário e status.

#### Navegação inferior

A navegação possui quatro áreas:

- Início;
- Horários;
- Reservas;
- Avisos.

### Consulta de horários

O painel de consulta permite selecionar:

- data;
- sala;
- filtro de somente horários livres.

Cada horário exibe:

- horário;
- descrição de disponibilidade;
- botão de reserva, se estiver livre;
- botão de erro **Ocupado**, se estiver indisponível.

### Nova reserva

Fluxo:

1. Abrir **Consultar horários**.
2. Selecionar data.
3. Selecionar sala.
4. Escolher um horário livre.
5. Confirmar a reserva.
6. Atualizar a tela inicial.
7. Registrar notificação no sino.

A reserva guarda:

```javascript
{
  room,
  date,
  time,
  active: true
}
```

### Tentativa de reservar horário ocupado

Quando a pessoa toca em um horário ocupado:

1. O sistema não cria reserva.
2. O horário permanece ocupado.
3. É criada uma notificação de erro.
4. O sino recebe um contador.
5. Um toast laranja informa que a sala está ocupada.

### Minhas reservas

Quando existe reserva ativa, o painel mostra:

- sala;
- data;
- horário;
- lembrete;
- botão de reagendar;
- botão de cancelar.

Quando não existe reserva, o painel oferece o caminho para consultar horários.

### Reagendamento

O sistema verifica os horários livres e ocupados da mesma sala e data.

#### Reagendamento bem-sucedido

- altera o horário da reserva;
- atualiza o resumo da tela inicial;
- registra notificação;
- mostra toast verde.

#### Reagendamento para horário ocupado

- não altera a reserva original;
- registra uma notificação de erro;
- usa a cor vermelha no painel de notificações;
- mostra toast laranja;
- informa qual horário está ocupado.

### Cancelamento

Fluxo:

1. Abrir **Minhas reservas**.
2. Tocar em **Cancelar reserva**.
3. Confirmar a ação.
4. Marcar a reserva como inativa.
5. Liberar o horário na tela inicial.
6. Registrar notificação de cancelamento.
7. Fechar o painel.
8. Retornar para a tela inicial.

### Notificações

As notificações ficam em memória durante a sessão do navegador. O contador do sino e o card de resumo são atualizados quando uma notificação é criada.

Tipos atuais:

| Tipo | Exemplo | Aparência |
|---|---|---|
| Reserva | Nova reserva confirmada | Verde |
| Reagendamento | Reserva reagendada | Verde |
| Cancelamento | Reserva cancelada | Neutra/verde |
| Ocupado | Horário ocupado | Vermelha |
| Erro de reagendamento | Destino ocupado | Vermelha |

### Painéis e acessibilidade

Os painéis utilizam:

- `role="dialog"`;
- `aria-modal="true"`;
- `aria-labelledby`;
- botões com rótulos acessíveis;
- foco visível;
- ícones SVG com textos alternativos quando necessário.

---

## 6. Tecnologias utilizadas

### `index.html`

- HTML5;
- Bootstrap 5.3.9 via CDN;
- CSS próprio em `styles.css`;
- JavaScript em `script.js`;
- `localStorage` para dados locais;
- SVG para logotipo e ícones.

### `index2.html`

- HTML5;
- CSS incorporado;
- JavaScript incorporado;
- SVG inline para ícones;
- APIs do navegador para relógio e bateria;
- layout responsivo sem framework externo.

---

## 7. Critérios de aceitação principais

### Consulta

- A pessoa consegue selecionar data e sala.
- A lista muda conforme a combinação selecionada.
- Horários livres possuem ação de reserva.
- Horários ocupados ficam identificados visualmente.

### Reserva

- Uma reserva só é criada para horário livre.
- Sala, data e horário escolhidos ficam registrados.
- A tela inicial mostra a reserva criada.
- O sino recebe notificação de confirmação.

### Cancelamento

- O sistema pede confirmação.
- A reserva é desativada somente após confirmação.
- O usuário retorna para a tela inicial.
- O cancelamento gera uma notificação.

### Reagendamento

- Horários livres podem ser selecionados.
- Horários ocupados não substituem a reserva original.
- O sistema informa o conflito.
- O sucesso ou erro gera notificação correspondente.

### Experiência mobile

- A interface cabe em uma tela de celular.
- Os controles possuem área adequada para toque.
- A navegação inferior permanece disponível.
- Os modais aparecem como painéis inferiores.
- A interface não depende de hover para funcionar.

---

## 8. Testes realizados

Foram verificados no navegador:

1. Abertura do `index.html`.
2. Presença do botão **Versão final**.
3. Redirecionamento para `index2.html`.
4. Login com credenciais demonstrativas.
5. Estado inicial sem reserva.
6. Consulta por data e sala.
7. Resultados diferentes para Sala 1 e Sala 2.
8. Resultados diferentes para 10/11 e 12/11.
9. Reserva de horário livre.
10. Registro de nova reserva no sino.
11. Tentativa de reserva em horário ocupado.
12. Notificação de erro vermelha.
13. Toast de erro laranja.
14. Reagendamento para horário livre.
15. Reagendamento para horário ocupado.
16. Cancelamento de reserva.
17. Retorno à tela inicial após cancelamento.
18. Atualização do contador de notificações.
19. Ícones SVG e navegação inferior.
20. Leitura de horário e bateria quando suportada pelo navegador.

---

## 9. Limitações conhecidas

### Autenticação

O login é apenas uma simulação local. As credenciais ficam no código para demonstração e não devem ser usadas em produção.

### Persistência do aplicativo final

As reservas e notificações do `index2.html` ficam em memória. Ao recarregar a página, o estado volta ao início sem reserva.

Para uma versão real, seria necessário:

- backend;
- banco de dados;
- autenticação;
- controle de concorrência;
- API de reservas;
- sincronização entre usuários.

### Bateria em celulares

`navigator.getBattery()` não é suportado por todos os navegadores. Em especial, o Safari do iPhone não disponibiliza o percentual real de bateria para uma página HTML comum. O aplicativo não deve inventar um valor quando a API estiver indisponível.

### Notificações reais

As notificações atuais são internas ao protótipo. Não são notificações push e não continuam após fechar a página.

### Dados de disponibilidade

Os horários são dados demonstrativos cadastrados no JavaScript. Eles não representam a agenda real da Biblioteca IFPI.

---

## 10. Melhorias futuras

1. Criar uma API para salas, usuários e reservas.
2. Persistir reservas em banco de dados.
3. Implementar autenticação real.
4. Permitir múltiplos usuários simultâneos.
5. Adicionar notificações push.
6. Integrar calendário do celular.
7. Permitir seleção de duração da reserva.
8. Adicionar horários noturnos e finais de semana.
9. Criar filtro por capacidade e recursos da sala.
10. Transformar o protótipo em aplicativo com Capacitor para acesso nativo à bateria e notificações.
11. Adicionar testes automatizados de unidade e integração.
12. Separar o CSS e o JavaScript do `index2.html` em arquivos próprios quando o projeto entrar em produção.

---

## 11. Conclusão

O projeto evoluiu de uma documentação acadêmica com protótipos de baixa fidelidade para um protótipo final navegável e responsivo. O `index.html` registra o processo de Scrum e as evidências de inspeção e adaptação. O `index2.html` concentra a experiência final da pessoa usuária, com consulta por data e sala, estados de disponibilidade, reservas, reagendamento, cancelamento e notificações.

A principal melhoria funcional foi substituir respostas ambíguas por estados claros: livre, ocupado, confirmado, cancelado e erro. A principal melhoria visual foi adaptar a interface para o formato de aplicativo mobile, com navegação inferior, bottom sheets, ícones SVG e feedback visual para cada ação.

---

## 12. Relação com as atividades fornecidas

Esta seção relaciona a implementação com os PDFs disponíveis em:

```text
C:\xampp\htdocs\ifpi\engenharia-ifpi\atividade
```

Os arquivos usados como referência foram:

1. `01_Introducao_ao_Scrum_Atividades_em_Trio...pdf`
2. `02_Papeis_Artefatos_e_Eventos_do_Scrum...pdf`
3. `03_Product_Owner_Atividades_em_Trio.pdf`
4. `04_Scrum_Master_Atividades_em_Trio.pdf`
5. `05_Time_Scrum_Atividades_em_Trio.pdf`
6. `06_a_10_Eventos_do_Scrum_Atividades_em_Trio.pdf`
7. `11_Product_Backlog_Atividades_em_Trio.pdf`
8. `12_User_Stories_Atividades_em_Trio.pdf`

### Atividade 01 — Introdução ao Scrum

#### O que o material solicitou

O trio deveria aplicar transparência, inspeção e adaptação em duas rodadas de um protótipo de consulta da Sala 1:

- 09h: sala livre;
- 10h: sala ocupada;
- 11h: sala livre.

Na primeira rodada, a resposta do horário ocupado deveria ficar vazia. Depois da inspeção, a equipe deveria melhorar a mensagem para tornar o problema visível.

#### Implementação no projeto

No `index.html`, a Atividade 01 contém dois protótipos:

- **Protótipo inicial**: representa a resposta ambígua do horário ocupado.
- **Protótipo adaptado**: mostra a mensagem de horário ocupado.

No `script.js`, a função `consult()` representa a diferença entre as duas rodadas:

- na versão inicial, o horário ocupado não mostra resposta;
- na versão adaptada, mostra `Sala 1 ocupada. Escolha outro horário.`.

#### Resultado da melhoria

A melhoria transforma um estado ambíguo em uma resposta verificável. A pessoa passa a distinguir:

- horário livre;
- horário ocupado;
- ausência de resposta.

Essa atividade originou a decisão de nunca deixar uma consulta importante sem feedback no `index2.html`.

### Atividade 02 — Papéis, artefatos e eventos do Scrum

#### O que o material solicitou

O trio deveria criar uma função de reserva e testar dois casos:

- reservar a Sala 1 às 09h: confirmar;
- reservar a Sala 1 às 10h: informar ocupado sem confirmar.

Também deveria registrar Meta do Produto, Product Backlog, Sprint Backlog, plano, Review e Retrospectiva.

#### Implementação no projeto

O `index.html` documenta:

- Product Owner;
- Scrum Master;
- Developers;
- Meta do Produto;
- Product Backlog;
- Sprint Backlog;
- Definição de Pronto;
- testes A e B;
- decisões da Review;
- melhoria da Retrospectiva.

No `index2.html`, a função aparece como um fluxo executável:

1. selecionar uma sala;
2. selecionar uma data;
3. selecionar um horário;
4. verificar disponibilidade;
5. confirmar uma reserva somente se o horário estiver livre;
6. informar erro se estiver ocupado.

### Atividade 03 — Product Owner

#### O que o material solicitou

O Product Owner deveria ordenar três melhorias:

- enviar lembrete;
- cancelar reserva;
- personalizar cores.

Depois, uma nova informação deveria levar o time a revisar a ordem: reservas não utilizadas continuavam bloqueando horários.

#### Implementação no projeto

No `index.html`, o objeto `featureItems` representa as três melhorias:

```javascript
{
  A: "Enviar lembrete",
  B: "Cancelar reserva",
  C: "Personalizar as cores"
}
```

Também existem duas ordens:

- ordem inicial: lembrete, cancelamento, personalização;
- ordem revisada: cancelamento, lembrete, personalização.

Os controles permitem alterar a prioridade e restaurar a ordem padrão.

#### Relação com o `index2.html`

As duas melhorias de maior valor aparecem no aplicativo final:

- cancelamento libera o horário e retorna para a tela inicial;
- notificações informam novas reservas, cancelamentos e erros.

A personalização de cores foi mantida como simulação acadêmica no `index.html`, não como configuração do aplicativo final.

### Atividade 04 — Scrum Master e impedimentos

#### O que o material solicitou

O cenário apresentava um impedimento: a conta de teste havia perdido acesso e o time não conseguia testar o cancelamento. O Scrum Master deveria:

1. identificar o que estava bloqueado;
2. identificar o efeito na Meta da Sprint;
3. encaminhar o pedido ao suporte;
4. definir quando verificar a resposta;
5. adaptar o plano enquanto aguardava.

#### Implementação no projeto

O `index.html` registra:

- o impedimento de acesso;
- a mensagem simulada ao suporte;
- o que poderia ser adiantado;
- a verificação posterior;
- a confirmação de cancelamento;
- a consulta do horário liberado.

Essa parte não é uma integração real com suporte. Ela é uma simulação do processo de facilitação solicitado pela atividade.

### Atividade 05 — Time Scrum e consistência entre telas

#### O que o material solicitou

O time deveria garantir que duas telas apresentassem estados coerentes:

- `Minhas reservas`;
- `Consultar horários`.

Caso A: confirmar cancelamento deveria deixar a reserva cancelada e o horário livre.

Caso B: voltar deveria manter a reserva ativa e o horário ocupado.

#### Implementação no projeto

No `index.html`, as simulações `five-*` representam os dois celulares e permitem ativar uma inconsistência para discussão.

No `index2.html`, o comportamento foi implementado de modo integrado:

- `state.reservation.active = false` remove a reserva da tela inicial;
- `updateHome()` atualiza contador, próximo horário e card vazio;
- a consulta usa os dados da disponibilidade;
- o cancelamento cria uma notificação;
- o painel é fechado e o usuário retorna ao início.

Assim, a mudança não fica apenas em uma tela: o estado da reserva influencia a home, o painel de reservas e as notificações.

### Atividades 06 a 10 — Sprint, Daily, Review e Retrospectiva

#### Cenário dos PDFs

O roteiro usa a seguinte situação:

| Horário | Estado inicial da Sala 1 |
|---|---|
| 10h | Reservada por Ana |
| 11h | Livre |
| 14h | Reservada por Bruno |

Ana tenta trocar sua reserva das 10h para as 11h ou para as 14h.

#### Planejamento da Sprint

O item principal é o reagendamento básico, estimado em três períodos. Ele exige:

- troca para horário livre;
- preservação da reserva quando o destino está ocupado;
- atualização das duas telas;
- testes dos dois resultados.

No `index2.html`, esse item corresponde aos botões **Reagendar**, aos horários disponíveis e aos horários ocupados.

#### Reunião Diária

O problema indicado pelo roteiro é uma divergência: `Minhas reservas` mostra o novo horário, mas `Consultar horários` mantém o estado antigo.

O `index2.html` evita essa divergência ao usar a mesma estrutura de estado para atualizar a reserva e a tela inicial. A função `updateHome()` é chamada quando:

- uma reserva é criada;
- uma reserva é reagendada;
- uma reserva é cancelada.

#### Review da Sprint

Na Review, o estudante relata que precisou abrir outra tela para confirmar o novo horário. A melhoria esperada é uma confirmação detalhada com:

- sala;
- data;
- novo horário.

No aplicativo final, o toast de sucesso e o card da reserva exibem a sala, a data e o horário registrados. As notificações também descrevem a alteração.

#### Retrospectiva

A melhoria de processo derivada do roteiro é conferir as telas em conjunto antes da demonstração. No projeto, essa prática é refletida na validação dos seguintes estados:

- home sem reserva;
- reserva ativa;
- destino livre;
- destino ocupado;
- reserva cancelada;
- notificações correspondentes.

### Atividade 11 — Product Backlog na prática

#### Relatos analisados

O PDF apresenta cinco relatos:

- Ana precisa confirmar os dados depois de reagendar;
- Bruno precisa de lembrete;
- Júlia quer filtrar somente horários livres;
- a equipe quer conferir as telas em dupla;
- a coordenação quer uma tela mais moderna, mas ainda não explicou o problema.

#### Itens relacionados

| Item do material | Necessidade | Implementação |
|---|---|---|
| PB-01 | Mostrar sala, data e novo horário após reagendamento | Card da reserva, toast e notificações |
| PB-02 | Histórico de reagendamentos | Ainda não implementado como lista persistente |
| PB-F | Filtrar horários livres | Checkbox `Somente horários livres` |
| PB-L | Lembrete 30 minutos antes | Representado visualmente, mas sem agendamento real |
| R4 | Conferência em dupla | Registrado como prática de teste/documentação |
| R5 | Tela mais moderna | Redesign mobile-first do `index2.html` |

#### Seleção da Sprint

O foco escolhido foi reduzir a dúvida após mudanças de reserva. Isso explica a prioridade de:

1. mostrar o resultado da reserva;
2. informar indisponibilidade;
3. oferecer consulta filtrada;
4. deixar histórico e lembretes reais para evolução futura.

### Atividade 12 — User Stories, INVEST, critérios e cenários

#### História PB-01

```text
Como estudante que acabou de reagendar uma sala,
quero ver a sala, a data e o novo horário na confirmação,
para conferir a troca sem abrir outra tela.
```

#### Critérios implementados

**CA-01 — Sucesso**

Quando o reagendamento é concluído, o aplicativo apresenta a sala, a data e o novo horário.

**CA-02 — Destino ocupado**

Quando o destino está ocupado, o aplicativo informa a indisponibilidade e mantém a reserva original.

#### Cenários correspondentes

**CT-01 — Troca para horário livre**

- Dado: a reserva existe e outro horário está livre;
- Quando: a pessoa confirma a troca;
- Então: a reserva é atualizada e a home mostra o novo horário.

**CT-02 — Datas diferentes**

- Dado: a pessoa consulta datas e salas diferentes;
- Quando: escolhe uma combinação específica;
- Então: o sistema registra a data e a sala escolhidas, sem usar o valor de outra consulta.

**CT-03 — Destino ocupado**

- Dado: o destino está ocupado;
- Quando: a pessoa tenta reagendar;
- Então: a reserva original permanece ativa e o erro é exibido em vermelho e laranja.

#### História PB-F — filtro

```text
Como estudante que consulta uma sala,
quero visualizar somente os horários livres,
para encontrar uma opção reservável sem percorrer todos os horários ocupados.
```

No `index2.html`, o filtro:

- preserva a data selecionada;
- preserva a sala selecionada;
- mostra somente objetos com `free: true`;
- exibe mensagem quando nenhum horário está livre;
- permite voltar à lista completa desmarcando o filtro.

#### História PB-L — lembrete

O PDF define um lembrete 30 minutos antes do horário vigente, incluindo regras para reserva reagendada e cancelada. O `index2.html` ainda não executa um agendador real de lembretes. Atualmente ele:

- exibe visualmente o campo de lembrete na reserva;
- exibe notificações internas relacionadas às ações;
- registra o novo horário após reagendamento.

O próximo incremento deve implementar a regra temporal real e garantir que:

- o lembrete antigo seja cancelado após reagendamento;
- o novo lembrete use o novo horário;
- reserva cancelada não gere lembrete;
- a regra de exatamente 30 minutos seja testada;
- a regra de menos de 30 minutos seja testada.

---

## 13. Funcionamento completo do `index2.html`

### Estado inicial

Ao abrir a página:

1. aparece a tela de login;
2. os campos vêm preenchidos com dados demonstrativos;
3. o aplicativo ainda não está visível;
4. não existe reserva ativa;
5. o contador de notificações começa em zero.

### Login

1. A pessoa informa usuário e senha.
2. O formulário compara com `aluno` e `ifpi123`.
3. Se estiver errado, aparece uma mensagem de erro.
4. Se estiver correto, `#login-screen` é ocultado.
5. `#app` é exibido.
6. `updateHome()` atualiza os dados da tela inicial.

### Consulta por data e sala

1. A pessoa toca em **Horários** ou **Consultar horários**.
2. O sistema abre o painel inferior.
3. A pessoa escolhe uma data.
4. A pessoa escolhe uma sala.
5. O sistema consulta `availability[data][room]`.
6. O título passa a mostrar a sala selecionada.
7. Cada horário recebe o estado `free: true` ou `free: false`.
8. O resumo mostra a data e a quantidade de horários.

### Filtro de horários livres

1. A pessoa marca **Somente horários livres**.
2. O sistema aplica `all.filter((slot) => slot.free)`.
3. Horários ocupados deixam de aparecer.
4. Se a lista ficar vazia, a interface orienta a consultar outra data ou desativar o filtro.

### Reserva de horário livre

1. A pessoa toca em **Reservar**.
2. O sistema abre a confirmação.
3. A confirmação utiliza a sala e a data atualmente selecionadas.
4. Após confirmar, cria:

```javascript
{
  room: salaSelecionada,
  date: dataSelecionada,
  time: horarioSelecionado,
  active: true
}
```

5. O resumo da home é atualizado.
6. O sino recebe uma notificação.
7. Um toast verde confirma a ação.

### Tentativa de reservar horário ocupado

1. O horário aparece como botão vermelho **Ocupado**.
2. Ao tocar nele, a reserva não é criada.
3. É registrada uma notificação do tipo `warning`.
4. A notificação do painel usa estilo de erro vermelho.
5. O toast temporário usa estilo de erro laranja.
6. A mensagem informa sala, data e horário.

### Reagendamento para horário livre

1. A pessoa abre **Minhas reservas**.
2. Toca em **Reagendar**.
3. O sistema verifica os horários livres da mesma data e sala.
4. A pessoa escolhe um destino livre.
5. Confirma a troca.
6. O horário da reserva é atualizado.
7. A home passa a mostrar o novo horário.
8. Uma notificação informa a alteração.

### Reagendamento para horário ocupado

1. A pessoa escolhe um destino marcado como ocupado.
2. O sistema abre uma confirmação de tentativa.
3. Ao confirmar, não altera a reserva original.
4. Registra uma notificação de erro.
5. Exibe alerta vermelho no painel.
6. Exibe toast laranja.
7. Informa que a reserva original continua ativa.

### Cancelamento

1. A pessoa abre **Minhas reservas**.
2. Toca em **Cancelar reserva**.
3. O sistema exibe a confirmação com sala, data e horário.
4. Ao confirmar, define `active: false`.
5. O card de reserva ativa é ocultado.
6. O card **Nenhuma reserva ativa** é exibido.
7. O contador de reservas volta para zero.
8. Uma notificação de cancelamento é criada.
9. O painel é fechado.
10. A navegação retorna para **Início**.

### Notificações

O objeto de estado contém:

```javascript
notifications: []
```

Cada novo aviso é inserido no início da lista:

```javascript
{
  title,
  message,
  type,
  time: "Agora"
}
```

O contador do sino, o card de notificações e o painel usam a mesma lista em memória. Isso evita que o sino mostre um número diferente do conteúdo do painel durante a sessão.

---

## 14. Matriz de rastreabilidade

| Origem | Requisito | Elemento no código | Resultado |
|---|---|---|---|
| Atividade 01 | Informar claramente horário ocupado | botão `occupied-button`, notificação e toast | Implementado |
| Atividade 02 | Confirmar horário livre | `renderConsult()` e modal de reserva | Implementado |
| Atividade 02 | Bloquear horário ocupado | `free: false` e aviso de erro | Implementado |
| Atividade 03 | Cancelar reserva | `#cancel-reservation` | Implementado |
| Atividade 03 | Enviar lembrete | visual de lembrete e notificações de sessão | Parcial |
| Atividade 04 | Tornar impedimento visível | registros no `index.html` | Simulado/documentado |
| Atividade 05 | Manter telas coerentes | `updateHome()` e estado único | Implementado |
| Atividades 06–10 | Reagendar para horário livre | `confirmReschedule()` | Implementado |
| Atividades 06–10 | Preservar reserva em destino ocupado | `confirmReschedule(time, false)` | Implementado |
| Atividade 11 | Filtro de horários | `free-filter` | Implementado |
| Atividade 11 | Confirmação detalhada | toast, card e notificações | Implementado |
| Atividade 11 | Histórico de alterações | PB-02 | Pendente |
| Atividade 12 | História PB-01 | reserva, reagendamento e confirmação | Implementado |
| Atividade 12 | Cenário com duas datas | `availability[date][room]` | Implementado |
| Atividade 12 | Lembrete com regra de 30 minutos | PB-L | Pendente |
| Atividade 12 | DoD e regressão | testes manuais documentados | Parcial |
| Melhoria visual | Tela mobile-first | CSS responsivo e bottom nav | Implementado |
| Melhoria visual | Ícones consistentes | SVG inline | Implementado |
| Melhoria de feedback | Erro laranja no toast | `.toast-error` | Implementado |

---

## 15. O que está pronto e o que falta

### Pronto no protótipo final

- login demonstrativo;
- layout mobile-first;
- barra de status;
- consulta por data;
- consulta por sala;
- disponibilidade diferente por combinação;
- filtro de horários livres;
- reserva de horário livre;
- bloqueio de horário ocupado;
- mensagem de erro vermelha no painel;
- toast de erro laranja;
- contador do sino;
- notificações de reserva;
- notificações de cancelamento;
- notificações de reagendamento;
- reagendamento para horário livre;
- preservação da reserva em destino ocupado;
- cancelamento com retorno à tela inicial;
- ícones SVG;
- leitura de bateria quando a API do navegador permite.

### Pendente para uma versão de produção

- autenticação real;
- banco de dados;
- API compartilhada;
- reservas persistentes;
- concorrência entre usuários;
- histórico de reagendamentos;
- lembretes temporizados reais;
- notificações push;
- sincronização com calendário;
- acesso confiável à bateria em iPhone;
- testes automatizados;
- backend para disponibilidade real.

---

## 16. Roteiro para apresentação do trabalho

### Parte 1 — Problema

Explique que a primeira versão deixava a pessoa sem saber por que um horário não podia ser reservado.

### Parte 2 — Evolução Scrum

Mostre que o grupo:

- observou o comportamento;
- identificou a dúvida;
- adaptou a resposta;
- testou novamente.

### Parte 3 — Sistema final

Demonstre:

1. login;
2. consulta de Sala 1 em 10/11;
3. consulta de Sala 2 em 10/11;
4. alteração para 12/11;
5. filtro de horários livres;
6. tentativa de tocar em horário ocupado;
7. reserva de horário livre;
8. abertura do sino;
9. reagendamento para horário livre;
10. tentativa de reagendamento para horário ocupado;
11. cancelamento;
12. retorno à tela inicial.

### Parte 4 — Relação com os critérios

Finalize explicando:

- o horário ocupado não confirma reserva;
- o erro aparece no painel e no toast;
- uma troca válida atualiza o estado;
- uma troca inválida preserva o estado original;
- o cancelamento libera a reserva na tela inicial;
- as diferentes datas e salas produzem resultados diferentes.

---

## 17. Resumo da linha de desenvolvimento

```text
Protótipo com resposta vazia
        ↓
Mensagem explícita de horário ocupado
        ↓
Reserva com confirmação
        ↓
Cancelamento e liberação do horário
        ↓
Correção de consistência entre telas
        ↓
Reagendamento para horário livre
        ↓
Preservação da reserva em destino ocupado
        ↓
Consulta por data e sala
        ↓
Filtro de horários livres
        ↓
Notificações e contador no sino
        ↓
Erros vermelhos no painel e laranja no toast
        ↓
Interface mobile-first com navegação inferior
        ↓
Documentação vinculada às Atividades 01–12
```
