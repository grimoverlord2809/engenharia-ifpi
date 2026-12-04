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
