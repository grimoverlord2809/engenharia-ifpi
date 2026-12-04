(() => {
  "use strict";

  // Controlador das atividades acadêmicas e dos protótipos exibidos em index.html.
  // O aplicativo final index2.html possui seu próprio JavaScript incorporado para
  // continuar funcionando de forma independente quando publicado.

    const storageKey = "scrum-lab-activity-data";
    const storedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const state = storedState && typeof storedState === "object" && !Array.isArray(storedState) ?
        storedState :
        {};
    const $ = (selector) => document.querySelector(selector);

    document.querySelectorAll("[data-login-screen]").forEach((loginScreen) => {
        const device = loginScreen.closest(".prototype-device");
        const userInput = loginScreen.querySelector("[data-login-user]");
        const passwordInput = loginScreen.querySelector("[data-login-password]");
        const submit = loginScreen.querySelector("[data-login-submit]");
        const feedback = loginScreen.querySelector("[data-login-feedback]");
        const appScreen = device ? .querySelector("[data-app-screen]");
        if (!device || !userInput || !passwordInput || !submit || !feedback || !appScreen) return;
        const login = () => {
            const user = userInput.value.trim();
            const password = passwordInput.value.trim();
            const demoUser = "aluno";
            const demoPassword = "ifpi123";
            if (user !== demoUser || password !== demoPassword) {
                feedback.textContent = "Usuário ou senha inválidos. Use aluno / ifpi123.";
                feedback.classList.add("error");
                return;
            }
            feedback.classList.remove("error");
            feedback.textContent = `Acesso simulado para ${user}.`;
            loginScreen.hidden = true;
            appScreen.hidden = false;
            device.classList.add("is-authenticated");
        };
        submit.addEventListener("click", login);
        [userInput, passwordInput].forEach((input) => input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") login();
        }));
    });

    const serverClockNodes = () => document.querySelectorAll("[data-server-clock]");
    const formatServerTime = (date) => new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Sao_Paulo"
    }).format(date);
    let serverClockTimer = null;
    const syncServerClock = async() => {
        let serverTime = null;
        // O navegador bloqueia fetch() para arquivos abertos via file:// por CORS.
        // Nesse caso, o horário local é suficiente para o protótipo.
        if (window.location.protocol !== "file:") {
            try {
                const response = await fetch(window.location.href, { method: "HEAD", cache: "no-store" });
                const rawServerTime = response.headers.get("X-Server-Time") || response.headers.get("Date");
                if (rawServerTime) {
                    const parsed = new Date(rawServerTime);
                    if (!Number.isNaN(parsed.getTime())) serverTime = parsed;
                }
            } catch (error) {
                // Se o servidor estiver temporariamente indisponível, mantém o relógio local.
            }
        }
        if (!serverTime) serverTime = new Date();
        const render = () => {
            serverClockNodes().forEach((node) => { node.textContent = formatServerTime(serverTime); });
            serverTime = new Date(serverTime.getTime() + 1000);
        };
        render();
        if (serverClockTimer) clearInterval(serverClockTimer);
        serverClockTimer = setInterval(render, 1000);
    };
    syncServerClock();
    setInterval(syncServerClock, 60000);

    const persist = (key, value) => {
        state[key] = value;
        localStorage.setItem(storageKey, JSON.stringify(state));
    };

    const memberIds = ["member-1", "member-2", "member-3"];
    // Com três integrantes, cada rodada dá um papel distinto a cada um e os papéis giram na rodada seguinte.
    const roleSets = [
        ["Scrum Master", "Product Owner", "Representante dos Developers"],
        ["Product Owner", "Representante dos Developers", "Scrum Master"],
        ["Representante dos Developers", "Scrum Master", "Product Owner"]
    ];

    // Migração: substitui o nome antigo que possa estar salvo neste navegador.
    if (state["member-1"] === "Gabriel Henrique Soares Bezerra Pereira") {
        state["member-1"] = "Gabriel Henrique Soares Bezerra Pereira";
        localStorage.setItem(storageKey, JSON.stringify(state));
    }
    if (state["member-2"] === "Valdeney Sousa") {
        state["member-2"] = "VALDENEY SOUSA AMARAL";
        localStorage.setItem(storageKey, JSON.stringify(state));
    }

    memberIds.forEach((id) => {
        const savedName = state[id];
        if (typeof savedName === "string" && savedName.trim()) $("#" + id).value = savedName;
    });

    // Evita que um nome antigo ou duplicado salvo neste navegador apareça em
    // mais de uma posição da equipe. Quando isso acontece, preservamos o nome
    // da primeira ocorrência e restauramos o valor original da posição repetida.
    const normalizeSavedMembers = () => {
        const usedNames = new Set();
        let changed = false;
        memberIds.forEach((id) => {
            const input = $("#" + id);
            const currentName = input.value.trim();
            const normalizedName = currentName.toLocaleLowerCase("pt-BR");
            if (!normalizedName || usedNames.has(normalizedName)) {
                const fallback = input.defaultValue.trim();
                const normalizedFallback = fallback.toLocaleLowerCase("pt-BR");
                if (fallback && !usedNames.has(normalizedFallback)) {
                    input.value = fallback;
                    state[id] = fallback;
                    usedNames.add(normalizedFallback);
                    changed = true;
                }
                return;
            }
            usedNames.add(normalizedName);
        });
        if (changed) localStorage.setItem(storageKey, JSON.stringify(state));
    };

    normalizeSavedMembers();

    const getMembers = () => memberIds.map((id, index) => $("#" + id).value.trim() || `Integrante ${index + 1}`);

    const hasDuplicateMembers = () => {
        const names = getMembers().map((name) => name.toLocaleLowerCase("pt-BR"));
        return new Set(names).size !== names.length;
    };

    // Distribuição de papéis por atividade (índice do integrante no trio).
    const activityRoleLists = {
        "activity-one-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ],
        "activity-one-roles-r2": [
            ["Product Owner", 0],
            ["Representante dos Developers", 1],
            ["Scrum Master", 2]
        ],
        "activity-three-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ],
        "activity-three-roles-r2": [
            ["Product Owner", 0],
            ["Representante dos Developers", 1],
            ["Scrum Master", 2]
        ],
        "activity-four-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ],
        "activity-four-roles-r2": [
            ["Product Owner", 0],
            ["Representante dos Developers", 1],
            ["Scrum Master", 2]
        ],
        "activity-five-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ],
        "activity-six-ten-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ],
        "activity-six-ten-daily-roles": [
            ["Developer 1 · encenação", 1],
            ["Developer 2 · encenação", 2],
            ["Observador da Daily", 0]
        ],
        "activity-eleven-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ],
        "activity-twelve-roles": [
            ["Scrum Master", 0],
            ["Product Owner", 1],
            ["Representante dos Developers", 2]
        ]
    };
    // As responsabilidades são fixas para que a entrega seja reproduzível e coincida
    // com o registro da aba Equipe. Trocas temporárias, como a encenação da Daily,
    // aparecem em uma lista própria e não alteram os papéis originais.
    const renderActivityRoleLists = (members) => {
        Object.entries(activityRoleLists).forEach(([containerId, baseAssignments]) => {
            const container = $("#" + containerId);
            if (!container) return;
            container.replaceChildren();
            baseAssignments.forEach(([role, memberIndex]) => {
                const row = document.createElement("div");
                row.className = "list-group-item d-flex justify-content-between gap-3";
                const label = document.createElement("strong");
                const member = document.createElement("span");
                label.textContent = role;
                member.textContent = members[memberIndex];
                row.append(label, member);
                container.append(row);
            });
        });
    };

    const renderRoles = () => {
        const members = getMembers();
        const rolesTable = $("#roles-table");
        const activityTwoRoles = $("#activity-two-roles");
        rolesTable.replaceChildren();
        activityTwoRoles.replaceChildren();

        roleSets.forEach((roles, round) => {
            const row = document.createElement("div");
            row.className = "list-group-item";
            const heading = document.createElement("strong");
            const assignments = document.createElement("span");
            heading.textContent = `Rodada ${round + 1}`;
            assignments.textContent = members.map((member, index) => `${member}: ${roles[index]}`).join(" · ");
            row.append(heading, assignments);
            rolesTable.append(row);
        });

        roleSets[0].forEach((role, index) => {
            const row = document.createElement("div");
            row.className = "list-group-item d-flex justify-content-between gap-3";
            const label = document.createElement("strong");
            const member = document.createElement("span");
            label.textContent = role;
            member.textContent = members[index];
            row.append(label, member);
            activityTwoRoles.append(row);
        });

        const badge = $("#badge-team");
        renderActivityRoleLists(members);
        const complete = memberIds.every((id) => $("#" + id).value.trim());
        badge.textContent = complete ? "Equipe definida" : "A preencher";
        badge.className = "badge " + (complete ? "text-bg-success" : "text-bg-secondary");
    };

    memberIds.forEach((id) => $("#" + id).addEventListener("input", () => {
        persist(id, $("#" + id).value);
        renderRoles();
    }));
    renderRoles();

    $("#save-team").addEventListener("click", () => {
        if (hasDuplicateMembers()) {
            $("#save-status").textContent = "Use um nome diferente para cada integrante.";
            $("#badge-team").textContent = "Nomes repetidos";
            $("#badge-team").className = "badge text-bg-danger";
            return;
        }
        memberIds.forEach((id) => persist(id, $("#" + id).value.trim()));
        $("#save-status").textContent = "Equipe salva neste navegador.";
        renderRoles();
    });

    const setPrototypeResponse = (response, title, message, status = "") => {
        response.hidden = false;
        response.className = ["prototype-response", "mt-3", status].filter(Boolean).join(" ");

        const heading = document.createElement("strong");
        heading.className = "prototype-response-title";
        heading.textContent = title;
        const detail = document.createElement("span");
        detail.className = "prototype-response-message";
        detail.textContent = message;
        response.replaceChildren(heading, detail);
    };

    const resetConsultation = (selectId, responseId, improved) => {
        const response = $("#" + responseId);
        const isBlankOccupiedResult = !improved && $("#" + selectId).value === "10";
        if (isBlankOccupiedResult) {
            response.replaceChildren();
            response.className = "prototype-response mt-3";
            response.hidden = true;
            return;
        }

        setPrototypeResponse(response, "Informações", "Escolha a sala e o horário para verificar disponibilidade.");
    };

    const consult = (selectId, responseId, improved) => {
        const time = $("#" + selectId).value;
        const response = $("#" + responseId);

        if (time === "10" && !improved) {
            response.replaceChildren();
            response.className = "prototype-response mt-3";
            response.hidden = true;
        } else if (time === "10") {
            setPrototypeResponse(response, "Atenção", "Sala 1 ocupada. Escolha outro horário.", "warning");
        } else {
            setPrototypeResponse(response, "Disponibilidade", "Sala 1 livre.", "success");
        }
    };

    $("#round-one-consult").addEventListener("click", () => consult("round-one-time", "round-one-response", false));
    $("#round-two-consult").addEventListener("click", () => consult("round-two-time", "round-two-response", true));
    $("#round-one-time").addEventListener("change", () => resetConsultation("round-one-time", "round-one-response", false));
    $("#round-two-time").addEventListener("change", () => resetConsultation("round-two-time", "round-two-response", true));

    const productBacklogCatalog = [
        { id: "reserve", title: "Reservar uma sala", description: "Evitar conflitos de horário." },
        { id: "cancel", title: "Cancelar uma reserva", description: "Liberar um horário quando necessário." },
        { id: "reminder", title: "Receber um lembrete", description: "Avisar antes do horário da reserva." }
    ];
    const savedProductOrder = state.productBacklogOrder;
    const validProductOrder = Array.isArray(savedProductOrder) &&
        savedProductOrder.length === productBacklogCatalog.length &&
        new Set(savedProductOrder).size === productBacklogCatalog.length &&
        savedProductOrder.every((id) => productBacklogCatalog.some((item) => item.id === id));
    const productBacklogItems = validProductOrder ?
        savedProductOrder.map((id) => productBacklogCatalog.find((item) => item.id === id)) :
        [...productBacklogCatalog];

    const renderProductBacklog = () => {
        const list = $("#product-backlog-list");
        list.replaceChildren();
        productBacklogItems.forEach((item, index) => {
            const row = document.createElement("li");
            const content = document.createElement("div");
            const title = document.createElement("strong");
            const description = document.createElement("p");
            const controls = document.createElement("div");
            row.className = "list-group-item";
            content.className = "backlog-item-content";
            title.textContent = item.title;
            description.className = "small text-body-secondary mt-1";
            description.textContent = item.description;
            content.append(title, description);
            controls.className = "backlog-item-controls";

            ["up", "down"].forEach((direction) => {
                const button = document.createElement("button");
                button.className = "btn btn-sm btn-outline-secondary";
                button.type = "button";
                button.textContent = direction === "up" ? "↑" : "↓";
                button.setAttribute("aria-label", `Mover ${item.title} ${direction === "up" ? "para cima" : "para baixo"}`);
                button.disabled = direction === "up" ? index === 0 : index === productBacklogItems.length - 1;
                button.addEventListener("click", () => {
                    const next = direction === "up" ? index - 1 : index + 1;
                    [productBacklogItems[index], productBacklogItems[next]] = [productBacklogItems[next], productBacklogItems[index]];
                    renderProductBacklog();
                    persist("productBacklogOrder", productBacklogItems.map((backlogItem) => backlogItem.id));
                });
                controls.append(button);
            });

            row.append(content, controls);
            list.append(row);
        });
    };
    renderProductBacklog();

    const reservationResponse = (time) => {
        const response = $("#reservation-response");
        if (time === "9") {
            setPrototypeResponse(response, "Reserva confirmada", "Sala 1 às 9h.", "success");
        } else {
            setPrototypeResponse(response, "Horário ocupado", "A reserva não foi confirmada.", "warning");
        }
    };
    $("#reserve-button").addEventListener("click", () => reservationResponse($("#reservation-time").value));

    const twoSummary = $("#activity-two-tests");
    const twoSummaryEmpty = twoSummary.innerHTML;
    const twoObserved = {};
    $("#reserve-button").addEventListener("click", () => {
        const time = $("#reservation-time").value;
        reservationResponse(time);
        const code = time === "9" ? "A" : time === "10" ? "B" : null;
        if (!code) return;
        const actual = $("#reservation-response").textContent.trim().replace(/\s+/g, " ");
        twoObserved[code] = actual;
        twoSummary.replaceChildren();
        Object.keys(twoObserved).sort().forEach((key) => {
            const line = document.createElement("p");
            line.className = "mb-2";
            line.textContent = `No teste ${key} (Sala 1 às ${key === "A" ? "9h" : "10h"}), observamos: ${twoObserved[key]}`;
            twoSummary.append(line);
        });
    });

    const featureItems = {
        A: { title: "Enviar lembrete", description: "Avisar antes do horário da reserva." },
        B: { title: "Cancelar reserva", description: "Liberar o horário para outra pessoa." },
        C: { title: "Personalizar as cores", description: "Escolher a cor da tela inicial." }
    };
    const defaultOrders = { initial: ["A", "B", "C"], revised: ["B", "A", "C"] };
    const priorityLabels = ["1º · Agora", "2º · Depois", "3º · Pode esperar"];
    const orders = {
        initial: [...defaultOrders.initial],
        revised: [...defaultOrders.revised]
    };

    const renderPriority = (orderName) => {
        const order = orders[orderName];
        const positions = ["first", "second", "third"];
        order.forEach((code, index) => {
            const target = $("#" + orderName + "-" + positions[index]);
            const item = featureItems[code];
            const card = document.createElement("div");
            const title = document.createElement("strong");
            const description = document.createElement("p");
            card.className = "priority-item";
            title.textContent = `${code} · ${item.title}`;
            description.textContent = item.description;
            card.append(title, description);
            target.replaceChildren(card);
        });

        const controls = $("#" + orderName + "-controls");
        controls.replaceChildren();
        controls.className = "priority-controls d-flex flex-wrap gap-2 mb-3";
        order.forEach((code, index) => {
            const control = document.createElement("div");
            const label = document.createElement("label");
            const select = document.createElement("select");
            select.id = `${orderName}-priority-${code}`;
            control.className = "priority-control";
            label.className = "form-label small mb-1";
            label.htmlFor = select.id;
            label.textContent = `${code} · ${featureItems[code].title}`;
            select.className = "form-select form-select-sm priority-position-select";

            priorityLabels.forEach((priorityLabel, position) => {
                const option = document.createElement("option");
                option.value = String(position);
                option.textContent = priorityLabel;
                select.append(option);
            });
            select.value = String(index);
            select.addEventListener("change", () => {
                const nextPosition = Number(select.value);
                const [movedCode] = order.splice(index, 1);
                order.splice(nextPosition, 0, movedCode);
                renderPriority(orderName);
            });
            control.append(label, select);
            controls.append(control);
        });
    };
    renderPriority("initial");
    renderPriority("revised");

    const resetPriority = (orderName) => {
        orders[orderName] = [...defaultOrders[orderName]];
        renderPriority(orderName);
    };
    $("#initial-reset-order").addEventListener("click", () => resetPriority("initial"));
    $("#revised-reset-order").addEventListener("click", () => resetPriority("revised"));

    const demoFlows = {
        cancel: {
            steps: [
                ["Abrimos nossas reservas", "Localizamos a reserva da Sala 1 às 10h."],
                ["Confirmamos o cancelamento", "Escolhemos “Cancelar reserva” no aplicativo."],
                ["Horário liberado", "A tela informa que outra pessoa pode consultar e reservar."]
            ],
            result: "Na simulação, o aplicativo informa que a Sala 1 às 10h foi liberada."
        },
        reminder: {
            steps: [
                ["Abrimos nossas reservas", "Localizamos a próxima reserva."],
                ["Solicitamos um lembrete", "Escolhemos receber uma notificação antes do horário."],
                ["Lembrete confirmado", "O aplicativo confirma o envio da notificação."]
            ],
            result: "Na simulação, o aplicativo confirma que enviará um lembrete antes da reserva."
        },
        colors: {
            steps: [
                ["Abrimos as configurações", "Acessamos as opções de aparência."],
                ["Escolhemos uma cor", "Selecionamos uma cor para a tela inicial."],
                ["Tela atualizada", "O aplicativo aplica a cor escolhida."]
            ],
            result: "Na simulação, a tela inicial passa a usar a cor escolhida."
        }
    };
    let demoTimer = null;
    const demoPhone = $("#demo-phone");
    const demoPhoneParts = {
        title: demoPhone.querySelector("[data-demo-title]"),
        subtitle: demoPhone.querySelector("[data-demo-subtitle]"),
        card: demoPhone.querySelector("[data-demo-card]"),
        cardTitle: demoPhone.querySelector("[data-demo-card-title]"),
        cardOwner: demoPhone.querySelector("[data-demo-card-owner]"),
        cardBadge: demoPhone.querySelector("[data-demo-card-badge]"),
        action: demoPhone.querySelector("[data-demo-action]"),
        response: demoPhone.querySelector("[data-demo-response]"),
        colorOptions: demoPhone.querySelector("[data-demo-color-options]")
    };
    let selectedDemoColor = "green";
    let continueDemo = null;

    const demoPhoneStates = {
        cancel: [
            { title: "Minhas reservas", subtitle: "Reserva ativa", cardTitle: "Sala 1 · 10h", owner: "Reserva de Ana", badge: "Reservada", state: "reservada", action: "Cancelar reserva", button: "btn-danger", responseTitle: "Confirmação", response: "A estudante pode confirmar ou voltar.", status: "Reserva localizada." },
            { title: "Confirmar cancelamento", subtitle: "Revisão da ação", cardTitle: "Sala 1 · 10h", owner: "Reserva de Ana", badge: "Reservada", state: "reservada", action: "Confirmar cancelamento", button: "btn-danger", responseTitle: "Atenção", response: "Ao confirmar, o horário ficará disponível.", status: "A estudante revisa e confirma o cancelamento." },
            { title: "Minhas reservas", subtitle: "Reserva cancelada", cardTitle: "Sala 1 · 10h", owner: "Reserva de Ana", badge: "Cancelada", state: "cancelada", action: "Consultar horários", button: "btn-success", responseTitle: "Horário liberado", response: "A Sala 1 às 10h está livre para outra pessoa.", status: "O cancelamento foi confirmado e o horário foi liberado." }
        ],
        reminder: [
            { title: "Minhas reservas", subtitle: "Reserva ativa", cardTitle: "Sala 1 · 10h", owner: "Reserva de Ana", badge: "Reservada", state: "reservada", action: "Ativar lembrete", button: "btn-primary", responseTitle: "Informações", response: "Nenhum lembrete foi configurado.", status: "A estudante abre a reserva que deseja acompanhar." },
            { title: "Configurar lembrete", subtitle: "Notificação da reserva", cardTitle: "Sala 1 · 10h", owner: "Aviso antes da reserva", badge: "30 min antes", state: "reservada", action: "Confirmar lembrete", button: "btn-primary", responseTitle: "Configuração", response: "O lembrete será enviado 30 minutos antes.", status: "A estudante escolhe receber a notificação." },
            { title: "Minhas reservas", subtitle: "Lembrete ativo", cardTitle: "Sala 1 · 10h", owner: "Notificação configurada", badge: "Lembrete ativo", state: "reservada", action: "Ver detalhes", button: "btn-success", responseTitle: "Lembrete confirmado", response: "A notificação está prevista para 9h30.", status: "O aplicativo confirma o lembrete do horário vigente." }
        ],
        colors: [
            { title: "Configurações", subtitle: "Aparência", cardTitle: "Tela inicial", owner: "Tema atual", badge: "Padrão", state: "reservada", action: "Escolher cor", button: "btn-primary", responseTitle: "Informações", response: "A tela usa a aparência padrão.", status: "A estudante abre as opções de aparência." },
            { title: "Escolher uma cor", subtitle: "Prévia da aparência", cardTitle: "Verde IFPI", owner: "Prévia da tela inicial", badge: "Selecionada", state: "reservada", action: "Aplicar cor", button: "btn-primary", responseTitle: "Cor escolhida", response: "A cor verde foi selecionada para a prévia.", status: "A estudante escolhe a cor verde IFPI." },
            { title: "Tela inicial", subtitle: "Aparência atualizada", cardTitle: "Tema verde IFPI", owner: "Personalização aplicada", badge: "Aplicada", state: "reservada", action: "Voltar ao início", button: "btn-success", responseTitle: "Tela atualizada", response: "A tela inicial passa a usar a cor escolhida.", status: "O aplicativo aplica a nova aparência." }
        ]
    };

    const renderDemoPhone = (code, stepIndex) => {
        const current = demoPhoneStates[code][stepIndex];
        demoPhone.dataset.demoFeature = code;
        demoPhone.dataset.demoColor = selectedDemoColor;
        demoPhoneParts.title.textContent = current.title;
        demoPhoneParts.subtitle.textContent = current.subtitle;
        demoPhoneParts.card.dataset.state = current.state;
        demoPhoneParts.cardTitle.textContent = current.cardTitle;
        demoPhoneParts.cardOwner.textContent = current.owner;
        demoPhoneParts.cardBadge.textContent = current.badge;
        demoPhoneParts.action.textContent = current.action;
        demoPhoneParts.action.className = `btn ${current.button} reservation-submit mt-2`;
        demoPhoneParts.action.hidden = code === "colors" && stepIndex === 1;
        demoPhoneParts.colorOptions.hidden = !(code === "colors" && stepIndex === 1);
        demoPhoneParts.colorOptions.querySelectorAll("[data-demo-color-option]").forEach((option) => {
            option.classList.toggle("is-selected", option.dataset.demoColorOption === selectedDemoColor);
        });
        setPrototypeResponse(demoPhoneParts.response, current.responseTitle, current.response, stepIndex === demoPhoneStates[code].length - 1 ? "success" : "");
    };

    const renderDemo = (animate = false) => {
        const code = $("#demo-feature").value;
        const demo = demoFlows[code];
        const stage = $("#flow-stage");
        const status = $("#demo-step-status");
        clearTimeout(demoTimer);
        stage.replaceChildren();
        if (!demo) {
            continueDemo = null;
            $("#demo-result").textContent = "Escolham uma melhoria antes de executar a demonstração.";
            status.textContent = "Escolha uma melhoria e clique em “Executar demonstração” para acompanhar a simulação na tela.";
            return;
        }

        const stepNodes = [];
        demo.steps.forEach(([heading, description], index) => {
            const step = document.createElement("div");
            const number = document.createElement("span");
            const title = document.createElement("h3");
            const detail = document.createElement("p");
            step.className = "flow-step col-md-4";
            number.className = "flow-step-number";
            number.textContent = `Etapa ${index + 1}`;
            title.textContent = heading;
            detail.textContent = description;
            step.append(number, title, detail);
            stage.append(step);
            stepNodes.push(step);
        });

        const showStep = (stepIndex) => {
            renderDemoPhone(code, stepIndex);
            stepNodes.forEach((node, index) => node.classList.toggle("is-active", index === stepIndex));
            status.textContent = `Etapa ${stepIndex + 1} de ${demo.steps.length}: ${demoPhoneStates[code][stepIndex].status}`;
            $("#demo-result").textContent = stepIndex === demo.steps.length - 1 ?
                demo.result :
                "Demonstração em andamento: acompanhe a mudança na tela ao lado.";
            if (animate && stepIndex < demo.steps.length - 1) {
                continueDemo = () => showStep(stepIndex + 1);
                if (code === "colors" && stepIndex === 1) {
                    status.textContent = "Etapa 2 de 3: escolha uma cor na tela para continuar a demonstração.";
                    return;
                }
                demoTimer = setTimeout(() => showStep(stepIndex + 1), 1100);
            } else {
                continueDemo = null;
            }
        };

        showStep(0);
    };
    demoPhoneParts.colorOptions.querySelectorAll("[data-demo-color-option]").forEach((option) => {
        option.addEventListener("click", () => {
            selectedDemoColor = option.dataset.demoColorOption;
            demoPhone.dataset.demoColor = selectedDemoColor;
            demoPhoneParts.colorOptions.querySelectorAll("[data-demo-color-option]").forEach((choice) => {
                choice.classList.toggle("is-selected", choice === option);
            });
            $("#demo-step-status").textContent = `Cor escolhida: ${option.textContent}. Clique em “Executar demonstração” novamente ou aguarde a próxima etapa.`;
            if (continueDemo) continueDemo();
        });
    });
    $("#demo-feature").addEventListener("change", () => {
        selectedDemoColor = "green";
        renderDemo(false);
    });
    $("#run-demo").addEventListener("click", () => renderDemo(true));

    // ===== Atividade 04 · Demonstração do fluxo de cancelamento =====
    // Celular interativo do cancelamento (reserva fictícia da Sala 1 às 10h).
    const cancelCard = $("#cancel-card");
    const cancelBadge = $("#cancel-badge");
    const cancelResponse = $("#cancel-response");
    const cancelConsultScreenResponse = $("#cancel-consult-screen-response");
    const cancelConsultRefresh = $("#cancel-consult-refresh");
    const cancelConsultReserve = $("#cancel-consult-reserve");
    const cancelModal = $("#cancel-modal");
    const cancelButtons = {
        start: $("#cancel-start"),
        consult: $("#cancel-consult"),
        reset: $("#cancel-reset")
    };
    const showCancelButtons = (...visible) => {
        Object.entries(cancelButtons).forEach(([name, button]) => { button.hidden = !visible.includes(name); });
    };
    const setCancelState = (state, badge) => {
        cancelCard.dataset.state = state;
        cancelBadge.textContent = badge;
    };
    const setCancelConsultState = (free) => {
        cancelConsultReserve.hidden = !free;
        if (free) {
            setPrototypeResponse(cancelConsultScreenResponse, "Horário liberado", "Sala 1 às 10h livre para outra pessoa reservar.", "success");
        } else {
            setPrototypeResponse(cancelConsultScreenResponse, "Consulta inicial", "Sala 1 às 10h ocupada.", "warning");
        }
    };
    const resetCancelPhone = () => {
        cancelModal.hidden = true;
        setCancelState("reservada", "Reservada");
        setCancelConsultState(false);
        showCancelButtons("start");
        setPrototypeResponse(cancelResponse, "Informações", "Reserva ativa. Toque em “Cancelar reserva”.");
    };
    cancelButtons.start.addEventListener("click", () => { cancelModal.hidden = false; });
    $("#cancel-back").addEventListener("click", () => {
        cancelModal.hidden = true;
        setPrototypeResponse(cancelResponse, "Cancelamento desfeito", "A reserva continua ativa.", "success");
    });
    $("#cancel-confirm").addEventListener("click", () => {
        cancelModal.hidden = true;
        setCancelState("cancelada", "Cancelada");
        showCancelButtons("consult", "reset");
        setPrototypeResponse(cancelResponse, "Reserva cancelada", "A reserva de Ana foi cancelada. Confira o horário em “Consultar horários”.", "success");
    });
    cancelButtons.consult.addEventListener("click", () => {
        setCancelConsultState(true);
        setPrototypeResponse(cancelResponse, "Consulta atualizada", "A outra pessoa consultou a Sala 1 às 10h na segunda tela.", "success");
    });
    cancelConsultRefresh.addEventListener("click", () => {
        setCancelConsultState(cancelCard.dataset.state === "cancelada");
    });
    cancelConsultReserve.addEventListener("click", () => {
        setPrototypeResponse(cancelConsultScreenResponse, "Reserva simulada", "A Sala 1 às 10h foi reservada nesta demonstração.", "success");
        cancelConsultReserve.hidden = true;
    });
    cancelButtons.reset.addEventListener("click", resetCancelPhone);

    // ===== Atividade 05 · Dois celulares pareados, inconsistência e registro ao vivo =====
    const fiveReservationCard = $("#five-reservation-card");
    const fiveReservationState = $("#five-reservation-state");
    const fiveReservationResponse = $("#five-reservation-response");
    const fiveConsultCard = $("#five-consult-card");
    const fiveConsultState = $("#five-consult-state");
    const fiveConsultResponse = $("#five-consult-response");
    const fiveBug = $("#five-bug");
    const fiveInconsistency = $("#five-inconsistency");
    const fiveModal = $("#five-modal");
    const fiveButtons = { start: $("#five-start"), reset: $("#five-reset") };
    const fiveLog = $("#five-tests-log");
    const fiveLogEmpty = fiveLog.innerHTML;
    const fiveObserved = {};

    const showFiveButtons = (...visible) => {
        Object.entries(fiveButtons).forEach(([name, button]) => { button.hidden = !visible.includes(name); });
    };
    const setFiveReservation = (active) => {
        fiveReservationCard.dataset.state = active ? "reservada" : "cancelada";
        fiveReservationState.textContent = active ? "Reserva ativa" : "Reserva cancelada";
    };
    const setFiveConsult = (busy) => {
        fiveConsultCard.dataset.state = busy ? "ocupada" : "livre";
        fiveConsultState.textContent = busy ? "Ocupado" : "Livre";
    };

    const renderFiveLog = () => {
        fiveLog.replaceChildren();
        const cases = Object.keys(fiveObserved).sort();
        if (!cases.length) {
            fiveLog.innerHTML = fiveLogEmpty;
            return;
        }
        cases.forEach((code) => {
            const result = fiveObserved[code];
            const line = document.createElement("p");
            line.className = "mb-2";
            line.textContent = `No caso ${code === "A" ? "A (Confirmar)" : "B (Voltar)"}, observamos: “Minhas reservas”: ${result.reservation}. “Consultar horários”: ${result.consult}. O resultado ${result.ok ? "atendeu" : "não atendeu"} ao esperado.`;
            fiveLog.append(line);
        });
    };

    const recordFiveCase = (code) => {
        const reservation = fiveReservationState.textContent;
        const consult = fiveConsultState.textContent;
        const ok = code === "A" ?
            reservation === "Reserva cancelada" && consult === "Livre" :
            reservation === "Reserva ativa" && consult === "Ocupado";
        fiveObserved[code] = { reservation, consult, ok };
        renderFiveLog();
    };

    const resetFiveScreens = () => {
        setFiveReservation(true);
        setFiveConsult(true);
        fiveModal.hidden = true;
        showFiveButtons("start");
        fiveInconsistency.hidden = true;
        setPrototypeResponse(fiveReservationResponse, "Informações", "Reserva ativa. Toque em “Cancelar reserva”.");
        setPrototypeResponse(fiveConsultResponse, "Informações", "Toque em “Consultar horários” para atualizar.");
    };

    fiveButtons.start.addEventListener("click", () => { fiveModal.hidden = false; });
    fiveButtons.reset.addEventListener("click", resetFiveScreens);
    $("#five-back").addEventListener("click", () => {
        resetFiveScreens();
        setPrototypeResponse(fiveReservationResponse, "Cancelamento desfeito", "A reserva continua ativa.", "success");
        recordFiveCase("B");
    });
    $("#five-confirm").addEventListener("click", () => {
        fiveModal.hidden = true;
        setFiveReservation(false);
        setFiveConsult(fiveBug.checked);
        showFiveButtons("reset");
        setPrototypeResponse(fiveReservationResponse, "Reserva cancelada", "A reserva de Ana foi cancelada.", "success");
        fiveInconsistency.hidden = !fiveBug.checked;
        recordFiveCase("A");
    });
    $("#five-consult").addEventListener("click", () => {
        const busy = fiveConsultState.textContent === "Ocupado";
        setPrototypeResponse(fiveConsultResponse, busy ? "Horário ocupado" : "Horário livre", busy ? "Sala 1 às 10h ocupada." : "Sala 1 às 10h livre para reservar.", busy ? "warning" : "success");
    });
    fiveBug.addEventListener("change", resetFiveScreens);

    const rsCard = $("#rs-reservation-card");
    const rsTitle = $("#rs-reservation-title");
    const rsResponse = $("#rs-reservation-response");
    const rsConsultResponse = $("#rs-consult-response");
    const rsBug = $("#rs-bug");
    const rsInconsistency = $("#rs-inconsistency");
    const rsLog = $("#rs-log");
    const rsLogEmpty = rsLog.innerHTML;
    const rsSlots = { 10: $("#rs-slot-10"), 11: $("#rs-slot-11"), 14: $("#rs-slot-14") };
    const rsObserved = {};
    let rsHour = 10;

    const setRsSlot = (hour, busy) => {
        const slot = rsSlots[hour];
        slot.dataset.state = busy ? "ocupada" : "livre";
        slot.querySelector(".cancel-card-badge").textContent = busy ? "Ocupado" : "Livre";
    };
    const rsSlotsText = () => Object.keys(rsSlots).map((h) => `${h}h ${rsSlots[h].dataset.state === "ocupada" ? "ocupado" : "livre"}`).join(", ");
    const renderRsLog = () => {
        const codes = Object.keys(rsObserved).sort();
        if (!codes.length) {
            rsLog.innerHTML = rsLogEmpty;
            return;
        }
        rsLog.replaceChildren();
        codes.forEach((code) => {
            const r = rsObserved[code];
            const line = document.createElement("p");
            line.className = "mb-2";
            line.textContent = `Teste ${code === "1" ? "1 (10h → 11h)" : "2 (10h → 14h)"}: “Minhas reservas”: ${r.reservation}. “Consultar horários”: ${r.consult}. O resultado ${r.ok ? "atendeu" : "não atendeu"} ao esperado.`;
            rsLog.append(line);
        });
    };
    const recordRs = (code) => {
        const reservation = `Sala 1 às ${rsHour}h`;
        const consult = rsSlotsText();
        const ok = code === "1" ?
            rsHour === 11 && consult === "10h livre, 11h ocupado, 14h ocupado" :
            rsHour === 10 && consult === "10h ocupado, 11h livre, 14h ocupado";
        rsObserved[code] = { reservation, consult, ok };
        renderRsLog();
    };
    let rsTarget = 11;
    const rsModal = $("#rs-modal");
    const rsPicker = $("#rs-picker");
    const rsStart = $("#rs-start");

    const resetRs = () => {
        rsHour = 10;
        rsTarget = 11;
        rsModal.hidden = true;
        rsPicker.hidden = true;
        rsStart.hidden = false;
        rsTitle.textContent = "Sala 1 · 10h";
        setRsSlot(10, true);
        setRsSlot(11, false);
        setRsSlot(14, true);
        rsInconsistency.hidden = true;
        setPrototypeResponse(rsResponse, "Informações", "Reserva da Sala 1 às 10h. Toque em “Reagendar”.");
        setPrototypeResponse(rsConsultResponse, "Informações", "Toque em “Consultar horários” para atualizar.");
    };

    rsStart.addEventListener("click", () => { rsPicker.hidden = false;
        rsStart.hidden = true; });
    const openRsModal = (hour) => {
        rsTarget = hour;
        $("#rs-modal-text").textContent = `Deseja trocar a reserva da Sala 1 das 10h para as ${hour}h?`;
        rsModal.hidden = false;
    };
    $("#rs-to-11").addEventListener("click", () => openRsModal(11));
    $("#rs-to-14").addEventListener("click", () => openRsModal(14));
    $("#rs-back").addEventListener("click", () => {
        rsModal.hidden = true;
        setPrototypeResponse(rsResponse, "Reagendamento cancelado", "A reserva continua às 10h.", "success");
    });
    $("#rs-confirm").addEventListener("click", () => {
        rsModal.hidden = true;
        rsPicker.hidden = true;
        if (rsTarget === 11) {
            rsHour = 11;
            rsTitle.textContent = "Sala 1 · 11h";
            setRsSlot(11, true);
            setRsSlot(10, rsBug.checked);
            setPrototypeResponse(rsResponse, "Reserva alterada", "Sua reserva da Sala 1 agora é às 11h.", "success");
            rsInconsistency.hidden = !rsBug.checked;
            recordRs("1");
        } else {
            setPrototypeResponse(rsResponse, "Horário indisponível", "As 14h já estão ocupadas. Sua reserva continua às 10h.", "warning");
            rsStart.hidden = false;
            recordRs("2");
        }
    });
    $("#rs-reset").addEventListener("click", resetRs);
    $("#rs-consult").addEventListener("click", () => {
        setPrototypeResponse(rsConsultResponse, "Sala 1 · 10/11", rsSlotsText(), "success");
    });
    rsBug.addEventListener("change", () => { resetRs();
        Object.keys(rsObserved).forEach((k) => delete rsObserved[k]);
        renderRsLog(); });
})();
