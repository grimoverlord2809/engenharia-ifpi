# engenharia-ifpi

Projeto acadêmico de Engenharia de Software sobre Scrum e prototipação da Biblioteca IFPI.

## Desenvolvedores

- Gabriel Henrique Soares Bezerra Pereira
- VALDENEY SOUSA AMARAL
- JOSE EWERTON DA CRUZ DE ARAUJO SANTOS

## Sobre o projeto

O projeto documenta a linha de desenvolvimento de uma aplicação para consulta e gerenciamento de reservas de salas da Biblioteca IFPI.

- `index.html`: documentação das atividades de Scrum, decisões, protótipos, testes e evolução do trabalho.
- `index2.html`: versão final navegável do aplicativo, com login demonstrativo, consulta de salas, reservas, reagendamento, cancelamento e notificações.
- `DOCUMENTACAO.md`: documentação completa da linha de desenvolvimento e das melhorias implementadas.

## Como o projeto funciona

O projeto possui duas experiências relacionadas:

### 1. Página acadêmica — `index.html`

O `index.html` funciona como o registro visual do trabalho de Engenharia de Software. Ele apresenta as atividades do Scrum em abas e reúne as decisões tomadas pelo trio durante o desenvolvimento.

Na página acadêmica é possível consultar:

- introdução ao Scrum;
- papéis do Product Owner, Scrum Master e Developers;
- artefatos e eventos do Scrum;
- responsabilidades dos integrantes;
- protótipos das primeiras rodadas;
- resultados dos testes de disponibilidade;
- decisões do Product Owner;
- impedimentos e encaminhamentos do Scrum Master;
- simulações de cancelamento;
- simulações de reagendamento;
- Product Backlog e Sprint Backlog;
- User Stories, critérios de aceitação e cenários de teste;
- Review, Retrospectiva e Definição de Pronto.

O botão **Versão final** abre o protótipo navegável. O botão **Abrir produção** acessa o aplicativo publicado.

### 2. Aplicativo final — `index2.html`

O `index2.html` simula a experiência de um estudante usando o aplicativo da Biblioteca IFPI.

#### Login

O acesso demonstrativo utiliza:

```text
Usuário: aluno
Senha: ifpi123
```

Depois do login, a tela inicial apresenta as reservas ativas, o próximo horário, as notificações, os atalhos e a próxima reserva.

#### Consulta de horários

O estudante pode selecionar uma data e uma sala. Os resultados são determinados pela combinação escolhida, portanto cada sala e data pode possuir horários diferentes.

Disponibilidade demonstrativa:

| Data | Sala | 09:00 | 10:00 | 11:00 | 14:00 |
|---|---|---|---|---|---|
| 10/11/2026 | Sala 1 | Livre | Ocupado | Livre | Ocupado |
| 10/11/2026 | Sala 2 | Ocupado | Livre | Ocupado | Livre |
| 12/11/2026 | Sala 1 | Ocupado | Ocupado | Ocupado | Ocupado |
| 12/11/2026 | Sala 2 | Livre | Ocupado | Livre | Ocupado |

Também existe o filtro **Somente horários livres**, que remove os horários ocupados da lista.

#### Nova reserva

O fluxo de reserva é:

1. Abrir **Consultar horários**.
2. Selecionar data.
3. Selecionar sala.
4. Escolher um horário livre.
5. Confirmar a reserva.
6. Atualizar a tela inicial.
7. Criar uma notificação no sino.

Horários ocupados não podem ser reservados. Ao tocar em um horário ocupado, o aplicativo apresenta uma mensagem de erro e registra uma notificação.

#### Notificações

O sino apresenta um contador de notificações novas. O aplicativo registra avisos para:

- nova reserva;
- cancelamento;
- reagendamento;
- tentativa de reservar horário ocupado;
- tentativa de reagendar para horário ocupado.

Os erros aparecem com destaque vermelho no painel de notificações e com toast laranja dentro do aplicativo.

#### Reagendamento

Em **Minhas reservas**, o estudante pode tocar em **Reagendar**. O sistema mostra horários livres e ocupados da mesma data e sala.

- Se o novo horário estiver livre, a reserva é alterada.
- Se o novo horário estiver ocupado, a reserva original é preservada.
- O resultado é apresentado na tela inicial e no sino de notificações.

#### Cancelamento

Ao cancelar uma reserva, o sistema pede confirmação. Depois da confirmação:

- a reserva fica inativa;
- o horário é liberado no estado da aplicação;
- a tela de reservas é atualizada;
- uma notificação de cancelamento é criada;
- o painel é fechado;
- o estudante retorna para a tela inicial.

## Arquitetura dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Página acadêmica, abas, protótipos e registro das atividades |
| `index2.html` | Aplicativo final mobile-first, com CSS e JavaScript incorporados |
| `script.js` | Interações da página acadêmica, equipe, papéis, backlog e simulações |
| `styles.css` | Estilos da página acadêmica e dos protótipos de celular |
| `DOCUMENTACAO.md` | Documentação detalhada da linha de desenvolvimento e rastreabilidade |
| `integrantes.json` | Nomes e papéis dos integrantes do trio |
| `logo-ifpi.svg` | Logotipo utilizado pelo projeto |

### Sobre o `script.js`

O `script.js` é o controlador do `index.html`. Ele não é o controlador principal do aplicativo final, porque o `index2.html` possui seu próprio JavaScript incorporado para funcionar como um arquivo independente.

No `index.html`, o `script.js`:

- valida o login dos protótipos;
- atualiza os relógios dos celulares simulados;
- salva os integrantes no `localStorage`;
- evita nomes duplicados;
- distribui os papéis nas rodadas;
- renderiza as responsabilidades em cada atividade;
- organiza o Product Backlog;
- executa as simulações de reserva;
- executa as simulações de cancelamento;
- executa as simulações de reagendamento;
- registra os resultados dos testes;
- demonstra decisões de prioridade e melhoria.

## Linha de desenvolvimento

O sistema evoluiu seguindo este fluxo:

1. Protótipo inicial com resposta vazia para horário ocupado.
2. Inspeção do teste e identificação da dúvida do usuário.
3. Mensagem explícita de horário ocupado.
4. Reserva de horários livres.
5. Bloqueio de reservas ocupadas.
6. Cancelamento e liberação de horário.
7. Correção da consistência entre telas.
8. Reagendamento para horário livre.
9. Preservação da reserva em destino ocupado.
10. Consulta diferente por sala e data.
11. Filtro de horários livres.
12. Notificações e contador do sino.
13. Feedback de erro vermelho e laranja.
14. Interface mobile-first com navegação inferior.
15. Documentação das atividades e dos critérios de teste.

## Estado do aplicativo

O `index2.html` inicia sem reserva ativa. O estado demonstrativo contém uma reserva somente depois que o usuário escolhe e confirma um horário livre.

Durante a sessão, o sistema controla:

```javascript
reservation: {
  room,
  date,
  time,
  active
}
```

E mantém as notificações em:

```javascript
notifications: []
```

O protótipo não utiliza banco de dados. Ao recarregar o `index2.html`, a sessão demonstrativa volta ao estado inicial.

## Testes principais

- Login válido e inválido.
- Consulta da Sala 1 em 10/11.
- Consulta da Sala 2 em 10/11.
- Consulta da Sala 1 e Sala 2 em 12/11.
- Filtro com horários livres.
- Data sem horários livres.
- Reserva de horário livre.
- Tentativa de reserva ocupada.
- Reagendamento para horário livre.
- Reagendamento para horário ocupado.
- Cancelamento confirmado.
- Cancelamento não confirmado.
- Atualização do sino e das notificações.
- Retorno para a tela inicial após cancelamento.

## Limitações

- O login é demonstrativo.
- As reservas ficam apenas em memória no `index2.html`.
- As notificações são internas ao protótipo e não são push real.
- Os horários são dados simulados.
- O lembrete de 30 minutos ainda não possui agendamento real.
- O histórico de reagendamentos ainda não foi implementado.
- A leitura de bateria depende do suporte do navegador e funciona de forma limitada em celulares, especialmente no iPhone.

Para produção real, seria necessário backend, banco de dados, autenticação, API de disponibilidade, controle de concorrência e serviço de notificações.

## Como executar

Na pasta do projeto, execute um servidor local:

```bash
python -m http.server 8765
```

Depois, abra:

```text
http://localhost:8765/index.html
```

Para acessar diretamente a versão final:

```text
http://localhost:8765/index2.html
```

## Versão em produção

- Página principal: https://ifpi-engenharia.poderdigital.xyz/
- Aplicativo final: https://ifpi-engenharia.poderdigital.xyz/index2.html

## Acesso demonstrativo

```text
Usuário: aluno
Senha: ifpi123
```

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- SVG
- LocalStorage
