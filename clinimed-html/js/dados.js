/**
 * DADOS FICTÍCIOS - Clinimed
 * Contém dados de especialidades, médicos, exames e agendamentos
 */

// ============ ESPECIALIDADES E MÉDICOS ============
const especialidades = [
    {
        id: 1,
        nome: 'Cardiologia',
        descricao: 'Doenças do coração e sistema circulatório'
    },
    {
        id: 2,
        nome: 'Dermatologia',
        descricao: 'Doenças da pele'
    },
    {
        id: 3,
        nome: 'Oftalmologia',
        descricao: 'Doenças dos olhos'
    },
    {
        id: 4,
        nome: 'Ortopedia',
        descricao: 'Doenças dos ossos e articulações'
    },
    {
        id: 5,
        nome: 'Neurologia',
        descricao: 'Doenças do sistema nervoso'
    },
    {
        id: 6,
        nome: 'Ginecologia',
        descricao: 'Saúde da mulher'
    }
];

// Médicos por especialidade
const medicos = {
    1: [ // Cardiologia
        {
            id: 101,
            nome: 'Dr. Carlos Silva',
            crm: '123456',
            especialidade: 'Cardiologia',
            experiencia: '15 anos'
        },
        {
            id: 102,
            nome: 'Dra. Maria Santos',
            crm: '123457',
            especialidade: 'Cardiologia',
            experiencia: '12 anos'
        }
    ],
    2: [ // Dermatologia
        {
            id: 201,
            nome: 'Dr. João Costa',
            crm: '123458',
            especialidade: 'Dermatologia',
            experiencia: '10 anos'
        },
        {
            id: 202,
            nome: 'Dra. Ana Paula',
            crm: '123459',
            especialidade: 'Dermatologia',
            experiencia: '8 anos'
        }
    ],
    3: [ // Oftalmologia
        {
            id: 301,
            nome: 'Dr. Pedro Oliveira',
            crm: '123460',
            especialidade: 'Oftalmologia',
            experiencia: '18 anos'
        }
    ],
    4: [ // Ortopedia
        {
            id: 401,
            nome: 'Dr. Roberto Alves',
            crm: '123461',
            especialidade: 'Ortopedia',
            experiencia: '20 anos'
        },
        {
            id: 402,
            nome: 'Dra. Fernanda Lima',
            crm: '123462',
            especialidade: 'Ortopedia',
            experiencia: '14 anos'
        }
    ],
    5: [ // Neurologia
        {
            id: 501,
            nome: 'Dr. Lucas Martins',
            crm: '123463',
            especialidade: 'Neurologia',
            experiencia: '16 anos'
        }
    ],
    6: [ // Ginecologia
        {
            id: 601,
            nome: 'Dra. Juliana Rocha',
            crm: '123464',
            especialidade: 'Ginecologia',
            experiencia: '13 anos'
        },
        {
            id: 602,
            nome: 'Dra. Beatriz Gomes',
            crm: '123465',
            especialidade: 'Ginecologia',
            experiencia: '11 anos'
        }
    ]
};

// ============ TIPOS DE EXAMES ============
const tiposExames = [
    {
        id: 1,
        nome: 'Hemograma',
        descricao: 'Análise completa do sangue'
    },
    {
        id: 2,
        nome: 'Raio-X',
        descricao: 'Radiografia de diferentes partes do corpo'
    },
    {
        id: 3,
        nome: 'Ultrassom',
        descricao: 'Ultrassonografia de órgãos internos'
    },
    {
        id: 4,
        nome: 'Eletrocardiograma',
        descricao: 'Análise da atividade cardíaca'
    },
    {
        id: 5,
        nome: 'Tomografia',
        descricao: 'Imagem detalhada de órgãos'
    },
    {
        id: 6,
        nome: 'Ressonância Magnética',
        descricao: 'Imagem de alta resolução'
    }
];

// Unidades/Locais para exames
const unidadesExames = {
    1: [ // Hemograma
        {
            id: 1001,
            nome: 'Laboratório Central',
            endereco: 'Av. Paulista, 1000',
            telefone: '(11) 3000-0001'
        },
        {
            id: 1002,
            nome: 'Laboratório Zona Leste',
            endereco: 'Rua das Flores, 500',
            telefone: '(11) 3000-0002'
        }
    ],
    2: [ // Raio-X
        {
            id: 2001,
            nome: 'Clínica de Radiologia',
            endereco: 'Av. Brasil, 2000',
            telefone: '(11) 3000-0003'
        }
    ],
    3: [ // Ultrassom
        {
            id: 3001,
            nome: 'Centro de Ultrassom',
            endereco: 'Rua da Saúde, 123',
            telefone: '(11) 3000-0004'
        }
    ],
    4: [ // Eletrocardiograma
        {
            id: 4001,
            nome: 'Clínica Cardíaca',
            endereco: 'Av. Paulista, 500',
            telefone: '(11) 3000-0005'
        }
    ],
    5: [ // Tomografia
        {
            id: 5001,
            nome: 'Centro de Diagnóstico',
            endereco: 'Rua das Imagens, 300',
            telefone: '(11) 3000-0006'
        }
    ],
    6: [ // Ressonância Magnética
        {
            id: 6001,
            nome: 'Instituto de Ressonância',
            endereco: 'Av. Imigrantes, 1500',
            telefone: '(11) 3000-0007'
        }
    ]
};

// ============ HORÁRIOS DISPONÍVEIS ============
const horariosDisponiveis = [
    '08:00',
    '08:30',
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30'
];

// ============ AGENDAMENTOS (Simulando banco de dados) ============
let agendamentos = [
    {
        id: 'CLIN001',
        tipo: 'consulta',
        especialidade: 'Cardiologia',
        profissional: 'Dr. Carlos Silva',
        data: '2024-12-15',
        hora: '10:00',
        paciente: 'João Silva',
        cpf: '123.456.789-00',
        telefone: '(11) 98765-4321',
        email: 'joao@email.com',
        status: 'confirmado',
        observacoes: 'Primeira consulta'
    },
    {
        id: 'EXAM001',
        tipo: 'exame',
        nomeExame: 'Hemograma',
        unidade: 'Laboratório Central',
        data: '2024-12-20',
        hora: '14:00',
        paciente: 'Maria Santos',
        cpf: '987.654.321-00',
        telefone: '(11) 98765-4322',
        email: 'maria@email.com',
        status: 'confirmado',
        observacoes: ''
    }
];

/**
 * Função para gerar um ID único para agendamentos
 */
function gerarProtocolo() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `CLIN${timestamp}${random}`.substring(0, 12);
}

/**
 * Função para validar CPF (simples)
 */
function validarCPF(cpf) {
    const cpfLimpo = cpf.replace(/\D/g, '');
    return cpfLimpo.length === 11;
}

/**
 * Função para formatar CPF
 */
function formatarCPF(cpf) {
    const cpfLimpo = cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) return cpf;
    return cpfLimpo.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

/**
 * Função para formatar telefone
 */
function formatarTelefone(telefone) {
    const telefoneLimpo = telefone.replace(/\D/g, '');
    if (telefoneLimpo.length !== 11) return telefone;
    return telefoneLimpo.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

/**
 * Função para formatar data
 */
function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}

/**
 * Função para verificar se uma data é válida (não é no passado)
 */
function isDataValida(data) {
    const dataEscolhida = new Date(data);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return dataEscolhida >= hoje;
}
