/**
 * CLINIMED - Sistema de Agendamento Online
 * Lógica principal em Vanilla JavaScript
 */

// ============ VARIÁVEIS GLOBAIS ============
let agendamentoAtual = {
    tipo: null,
    especialidade: null,
    especialidadeId: null,
    profissional: null,
    profissionalId: null,
    nomeExame: null,
    exameId: null,
    unidade: null,
    unidadeId: null,
    data: null,
    hora: null
};

let currentMonth = new Date();
let selectedDate = null;

// ============ INICIALIZAÇÃO ============
document.addEventListener('DOMContentLoaded', function() {
    atualizarAgendamentos();
    atualizarMesCalendario();
});

// ============ NAVEGAÇÃO ENTRE SEÇÕES ============
/**
 * Exibe uma seção e esconde as outras
 */
function showSection(sectionId) {
    // Esconde todas as seções
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostra a seção selecionada
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        
        // Se é a seção de agendamento, reseta os passos
        if (sectionId === 'agendamento') {
            resetarAgendamento();
        }
    }

    // Scroll para o topo
    window.scrollTo(0, 0);
}

// ============ FLUXO DE AGENDAMENTO ============
/**
 * Passo 1: Seleciona o tipo de serviço (Consulta ou Exame)
 */
function selectService(tipo) {
    agendamentoAtual.tipo = tipo;
    
    // Mostra passo 2
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    
    // Popula as opções do passo 2
    const step2Options = document.getElementById('step2-options');
    const step2Title = document.getElementById('step2-title');
    step2Options.innerHTML = '';
    
    if (tipo === 'consulta') {
        step2Title.textContent = 'Passo 2: Escolha a Especialidade';
        
        especialidades.forEach(esp => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `
                <strong>${esp.nome}</strong>
                <small>${esp.descricao}</small>
            `;
            btn.onclick = () => selectEspecialidade(esp.id, esp.nome);
            step2Options.appendChild(btn);
        });
    } else {
        step2Title.textContent = 'Passo 2: Escolha o Tipo de Exame';
        
        tiposExames.forEach(exame => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `
                <strong>${exame.nome}</strong>
                <small>${exame.descricao}</small>
            `;
            btn.onclick = () => selectExame(exame.id, exame.nome);
            step2Options.appendChild(btn);
        });
    }
    
    window.scrollTo(0, 0);
}

/**
 * Passo 2: Seleciona especialidade (para consulta)
 */
function selectEspecialidade(espId, espNome) {
    agendamentoAtual.especialidadeId = espId;
    agendamentoAtual.especialidade = espNome;
    
    // Mostra passo 3
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    
    // Popula médicos
    const step3Options = document.getElementById('step3-options');
    const step3Title = document.getElementById('step3-title');
    step3Options.innerHTML = '';
    step3Title.textContent = `Passo 3: Escolha o Médico - ${espNome}`;
    
    const medicosEsp = medicos[espId] || [];
    medicosEsp.forEach(med => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <strong>${med.nome}</strong>
            <small>CRM: ${med.crm}</small>
            <small>Experiência: ${med.experiencia}</small>
        `;
        btn.onclick = () => selectMedico(med.id, med.nome);
        step3Options.appendChild(btn);
    });
    
    window.scrollTo(0, 0);
}

/**
 * Passo 2: Seleciona tipo de exame
 */
function selectExame(exameId, exameNome) {
    agendamentoAtual.exameId = exameId;
    agendamentoAtual.nomeExame = exameNome;
    
    // Mostra passo 3
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    
    // Popula unidades
    const step3Options = document.getElementById('step3-options');
    const step3Title = document.getElementById('step3-title');
    step3Options.innerHTML = '';
    step3Title.textContent = `Passo 3: Escolha a Unidade - ${exameNome}`;
    
    const unidadesExame = unidadesExames[exameId] || [];
    unidadesExame.forEach(unidade => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <strong>${unidade.nome}</strong>
            <small>📍 ${unidade.endereco}</small>
            <small>📞 ${unidade.telefone}</small>
        `;
        btn.onclick = () => selectUnidade(unidade.id, unidade.nome);
        step3Options.appendChild(btn);
    });
    
    window.scrollTo(0, 0);
}

/**
 * Passo 3: Seleciona médico
 */
function selectMedico(medId, medNome) {
    agendamentoAtual.profissionalId = medId;
    agendamentoAtual.profissional = medNome;
    
    // Vai para passo 4 (Data e Hora)
    document.getElementById('step3').classList.remove('active');
    document.getElementById('step4').classList.add('active');
    
    atualizarMesCalendario();
    window.scrollTo(0, 0);
}

/**
 * Passo 3: Seleciona unidade de exame
 */
function selectUnidade(unidadeId, unidadeNome) {
    agendamentoAtual.unidadeId = unidadeId;
    agendamentoAtual.unidade = unidadeNome;
    
    // Vai para passo 4 (Data e Hora)
    document.getElementById('step3').classList.remove('active');
    document.getElementById('step4').classList.add('active');
    
    atualizarMesCalendario();
    window.scrollTo(0, 0);
}

// ============ CALENDÁRIO ============
/**
 * Atualiza o calendário do mês atual
 */
function atualizarMesCalendario() {
    const ano = currentMonth.getFullYear();
    const mes = currentMonth.getMonth();
    
    // Atualiza o título
    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                   'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    document.getElementById('monthYear').textContent = `${meses[mes]} ${ano}`;
    
    // Gera o calendário
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    // Dias da semana
    const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
    diasSemana.forEach(dia => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = dia;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Primeiro dia do mês
    const primeiroDia = new Date(ano, mes, 1).getDay();
    
    // Número de dias do mês
    const diasMes = new Date(ano, mes + 1, 0).getDate();
    
    // Adiciona espaços vazios antes do primeiro dia
    for (let i = 0; i < primeiroDia; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Adiciona os dias do mês
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    for (let dia = 1; dia <= diasMes; dia++) {
        const dayBtn = document.createElement('button');
        dayBtn.className = 'calendar-day';
        dayBtn.textContent = dia;
        
        const dataAtual = new Date(ano, mes, dia);
        dataAtual.setHours(0, 0, 0, 0);
        
        // Desabilita dias no passado
        if (dataAtual < hoje) {
            dayBtn.disabled = true;
            dayBtn.classList.add('disabled');
        } else {
            dayBtn.onclick = () => selectData(dataAtual);
        }
        
        calendarGrid.appendChild(dayBtn);
    }
}

/**
 * Vai para o mês anterior
 */
function previousMonth() {
    currentMonth.setMonth(currentMonth.getMonth() - 1);
    atualizarMesCalendario();
}

/**
 * Vai para o próximo mês
 */
function nextMonth() {
    currentMonth.setMonth(currentMonth.getMonth() + 1);
    atualizarMesCalendario();
}

/**
 * Seleciona uma data
 */
function selectData(data) {
    selectedDate = data;
    
    // Formata a data
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    agendamentoAtual.data = `${ano}-${mes}-${dia}`;
    
    // Mostra os horários disponíveis
    const timeSlots = document.getElementById('time-slots');
    timeSlots.innerHTML = '<h4>Horários Disponíveis:</h4><div class="time-slots-grid">';
    
    horariosDisponiveis.forEach(horario => {
        const btn = document.createElement('button');
        btn.className = 'time-slot-btn';
        btn.textContent = horario;
        btn.onclick = () => selectHora(horario);
        timeSlots.querySelector('.time-slots-grid').appendChild(btn);
    });
    
    timeSlots.innerHTML += '</div>';
}

/**
 * Seleciona um horário
 */
function selectHora(hora) {
    agendamentoAtual.hora = hora;
    
    // Mostra passo 5
    document.getElementById('step4').classList.remove('active');
    document.getElementById('step5').classList.add('active');
    
    // Mostra resumo do agendamento
    mostrarResumoAgendamento();
    
    window.scrollTo(0, 0);
}

/**
 * Mostra o resumo do agendamento
 */
function mostrarResumoAgendamento() {
    const resumo = document.getElementById('resumo-agendamento');
    
    let html = '<h4>Resumo do Agendamento:</h4><div class="resumo-content">';
    
    if (agendamentoAtual.tipo === 'consulta') {
        html += `
            <p><strong>Tipo:</strong> Consulta Médica</p>
            <p><strong>Especialidade:</strong> ${agendamentoAtual.especialidade}</p>
            <p><strong>Médico:</strong> ${agendamentoAtual.profissional}</p>
        `;
    } else {
        html += `
            <p><strong>Tipo:</strong> Exame</p>
            <p><strong>Exame:</strong> ${agendamentoAtual.nomeExame}</p>
            <p><strong>Unidade:</strong> ${agendamentoAtual.unidade}</p>
        `;
    }
    
    html += `
        <p><strong>Data:</strong> ${formatarData(agendamentoAtual.data)}</p>
        <p><strong>Hora:</strong> ${agendamentoAtual.hora}</p>
        </div>
    `;
    
    resumo.innerHTML = html;
}

// ============ CONFIRMAÇÃO DE AGENDAMENTO ============
/**
 * Confirma o agendamento
 */
function confirmarAgendamento(event) {
    event.preventDefault();
    
    // Coleta os dados do formulário
    const nome = document.getElementById('nome').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();
    const observacoes = document.getElementById('observacoes').value.trim();
    
    // Validações
    if (!nome) {
        alert('Por favor, preencha seu nome completo');
        return;
    }
    
    if (!validarCPF(cpf)) {
        alert('CPF inválido. Use o formato: 000.000.000-00');
        return;
    }
    
    if (!telefone) {
        alert('Por favor, preencha seu telefone');
        return;
    }
    
    if (!email) {
        alert('Por favor, preencha seu email');
        return;
    }
    
    // Cria o objeto de agendamento
    const protocolo = gerarProtocolo();
    const novoAgendamento = {
        id: protocolo,
        tipo: agendamentoAtual.tipo,
        especialidade: agendamentoAtual.especialidade || null,
        profissional: agendamentoAtual.profissional || null,
        nomeExame: agendamentoAtual.nomeExame || null,
        unidade: agendamentoAtual.unidade || null,
        data: agendamentoAtual.data,
        hora: agendamentoAtual.hora,
        paciente: nome,
        cpf: formatarCPF(cpf),
        telefone: formatarTelefone(telefone),
        email: email,
        status: 'confirmado',
        observacoes: observacoes
    };
    
    // Adiciona ao array de agendamentos
    agendamentos.push(novoAgendamento);
    
    // Salva no localStorage (simula persistência)
    localStorage.setItem('clinimed_agendamentos', JSON.stringify(agendamentos));
    
    // Mostra mensagem de sucesso
    document.getElementById('step5').classList.remove('active');
    document.getElementById('success-message').style.display = 'block';
    document.getElementById('protocolo').textContent = protocolo;
    
    // Atualiza a lista de agendamentos
    atualizarAgendamentos();
    
    window.scrollTo(0, 0);
}

// ============ MEUS AGENDAMENTOS ============
/**
 * Atualiza a lista de agendamentos
 */
function atualizarAgendamentos() {
    // Carrega do localStorage
    const agendamentosStorage = localStorage.getItem('clinimed_agendamentos');
    if (agendamentosStorage) {
        agendamentos = JSON.parse(agendamentosStorage);
    }
    
    const agendamentosList = document.getElementById('agendamentos-list');
    
    if (agendamentos.length === 0) {
        agendamentosList.innerHTML = '<p class="empty-message">Você ainda não tem agendamentos. <a href="#" onclick="showSection(\'agendamento\')">Agende agora!</a></p>';
        return;
    }
    
    agendamentosList.innerHTML = '';
    
    agendamentos.forEach((agendamento, index) => {
        const card = document.createElement('div');
        card.className = 'agendamento-card';
        
        let tipoTexto = agendamento.tipo === 'consulta' ? '👨‍⚕️ Consulta' : '🧪 Exame';
        let detalhesTexto = '';
        
        if (agendamento.tipo === 'consulta') {
            detalhesTexto = `
                <p><strong>Especialidade:</strong> ${agendamento.especialidade}</p>
                <p><strong>Médico:</strong> ${agendamento.profissional}</p>
            `;
        } else {
            detalhesTexto = `
                <p><strong>Exame:</strong> ${agendamento.nomeExame}</p>
                <p><strong>Unidade:</strong> ${agendamento.unidade}</p>
            `;
        }
        
        const statusClass = agendamento.status === 'confirmado' ? 'status-confirmado' : 'status-cancelado';
        
        card.innerHTML = `
            <div class="agendamento-header">
                <span>${tipoTexto}</span>
                <span class="status ${statusClass}">${agendamento.status.toUpperCase()}</span>
            </div>
            <div class="agendamento-details">
                ${detalhesTexto}
                <p><strong>Data:</strong> ${formatarData(agendamento.data)}</p>
                <p><strong>Hora:</strong> ${agendamento.hora}</p>
                <p><strong>Paciente:</strong> ${agendamento.paciente}</p>
                <p><strong>Protocolo:</strong> ${agendamento.id}</p>
            </div>
            <div class="agendamento-actions">
                <button class="btn btn-secondary" onclick="reagendarAgendamento(${index})">
                    ✏️ Reagendar
                </button>
                <button class="btn btn-danger" onclick="cancelarAgendamento(${index})">
                    ✕ Cancelar
                </button>
            </div>
        `;
        
        agendamentosList.appendChild(card);
    });
}

/**
 * Cancela um agendamento
 */
function cancelarAgendamento(index) {
    if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
        agendamentos[index].status = 'cancelado';
        localStorage.setItem('clinimed_agendamentos', JSON.stringify(agendamentos));
        atualizarAgendamentos();
        alert('Agendamento cancelado com sucesso!');
    }
}

/**
 * Reagenda um agendamento
 */
function reagendarAgendamento(index) {
    const agendamento = agendamentos[index];
    
    // Remove o agendamento antigo
    agendamentos.splice(index, 1);
    localStorage.setItem('clinimed_agendamentos', JSON.stringify(agendamentos));
    
    // Vai para a seção de agendamento
    showSection('agendamento');
    
    // Restaura os dados do agendamento anterior
    if (agendamento.tipo === 'consulta') {
        selectService('consulta');
        // Aguarda um pouco para a interface atualizar
        setTimeout(() => {
            const especialidadeId = Object.keys(medicos).find(key => 
                medicos[key].some(med => med.nome === agendamento.profissional)
            );
            if (especialidadeId) {
                selectEspecialidade(parseInt(especialidadeId), agendamento.especialidade);
            }
        }, 100);
    } else {
        selectService('exame');
    }
    
    alert('Você está reaendando seu agendamento. Escolha uma nova data e hora.');
}

// ============ FUNÇÕES AUXILIARES ============
/**
 * Volta para um passo anterior
 */
function goBack(step) {
    const steps = document.querySelectorAll('.step');
    steps.forEach(s => s.classList.remove('active'));
    
    const stepId = `step${step}`;
    const stepElement = document.getElementById(stepId);
    if (stepElement) {
        stepElement.classList.add('active');
    }
    
    window.scrollTo(0, 0);
}

/**
 * Reseta o agendamento
 */
function resetarAgendamento() {
    agendamentoAtual = {
        tipo: null,
        especialidade: null,
        especialidadeId: null,
        profissional: null,
        profissionalId: null,
        nomeExame: null,
        exameId: null,
        unidade: null,
        unidadeId: null,
        data: null,
        hora: null
    };
    
    selectedDate = null;
    currentMonth = new Date();
    
    // Mostra apenas o passo 1
    const steps = document.querySelectorAll('.step');
    steps.forEach(s => s.classList.remove('active'));
    document.getElementById('step1').classList.add('active');
    
    // Limpa o formulário
    document.getElementById('agendamento-form').reset();
    document.getElementById('success-message').style.display = 'none';
}

/**
 * Volta para a home
 */
function voltarHome() {
    resetarAgendamento();
    showSection('home');
}
