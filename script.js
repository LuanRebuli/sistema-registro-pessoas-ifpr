// Array para armazenar os registros
let registros = [];

// Referências aos elementos do DOM
const formRegistro = document.getElementById('formRegistro');
const inputId = document.getElementById('id');
const inputNome = document.getElementById('nome');
const inputOcupacao = document.getElementById('ocupacao');
const inputHorario = document.getElementById('horario');
const totalRegistrosEl = document.getElementById('totalRegistros');
const listaRegistrosEl = document.getElementById('listaRegistros');

// Event listener para o formulário
formRegistro.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validar se todos os campos estão preenchidos
    if (!inputId.value || !inputNome.value || !inputOcupacao.value || !inputHorario.value) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    // Criar um novo objeto de registro
    const novoRegistro = {
        id: inputId.value,
        nome: inputNome.value,
        ocupacao: inputOcupacao.value,
        horario: inputHorario.value
    };

    // Adicionar ao array
    registros.push(novoRegistro);

    // Limpar o formulário
    formRegistro.reset();
    inputId.focus();

    // Atualizar a página
    atualizarPagina();
});

// Função para atualizar a página inteira
function atualizarPagina() {
    atualizarTitulo();
    atualizarGrafico();
    atualizarListaRegistros();
}

// Função para atualizar o título
function atualizarTitulo() {
    totalRegistrosEl.textContent = `TOTAL DE REGISTROS: ${registros.length}`;
    document.title = `TOTAL DE REGISTROS: ${registros.length}`;
}

// Função para atualizar o gráfico
function atualizarGrafico() {
    // Contar cada ocupação
    const contagem = {
        'Aluno': 0,
        'Professor': 0,
        'Técnico': 0
    };

    registros.forEach(registro => {
        contagem[registro.ocupacao]++;
    });

    // Encontrar o máximo para calcular a porcentagem
    const total = registros.length;
    const max = Math.max(contagem['Aluno'], contagem['Professor'], contagem['Técnico']) || 1;

    // Atualizar as barras do gráfico
    const barras = document.querySelectorAll('.chart-bar .bar');
    const labels = document.querySelectorAll('.chart-bar .label');

    // Aluno
    barras[0].style.width = total > 0 ? (contagem['Aluno'] / max * 100) + '%' : '0%';
    barras[0].textContent = contagem['Aluno'];
    labels[0].textContent = `Aluno (${contagem['Aluno']})`;

    // Professor
    barras[1].style.width = total > 0 ? (contagem['Professor'] / max * 100) + '%' : '0%';
    barras[1].textContent = contagem['Professor'];
    labels[1].textContent = `Professor (${contagem['Professor']})`;

    // Técnico
    barras[2].style.width = total > 0 ? (contagem['Técnico'] / max * 100) + '%' : '0%';
    barras[2].textContent = contagem['Técnico'];
    labels[2].textContent = `Técnico (${contagem['Técnico']})`;
}

// Função para atualizar a lista de registros
function atualizarListaRegistros() {
    if (registros.length === 0) {
        listaRegistrosEl.innerHTML = '<p class="vazio">Nenhum registro ainda</p>';
        return;
    }

    listaRegistrosEl.innerHTML = registros.map((registro, index) => {
        const classeOcupacao = `registro-ocupacao ${obterClasseOcupacao(registro.ocupacao)}`;
        return `
            <div class="registro-card">
                <div class="registro-info">
                    <strong>ID: ${registro.id}</strong>
                    <strong>${registro.nome}</strong>
                    <div class="${classeOcupacao}">${registro.ocupacao}</div>
                    <small>Horário: ${registro.horario}</small>
                </div>
                <button class="btn-deletar" onclick="deletarRegistro(${index})">Deletar</button>
            </div>
        `;
    }).join('');
}

// Função para obter a classe CSS da ocupação
function obterClasseOcupacao(ocupacao) {
    switch(ocupacao) {
        case 'Aluno':
            return 'aluno-badge';
        case 'Professor':
            return 'professor-badge';
        case 'Técnico':
            return 'tecnico-badge';
        default:
            return '';
    }
}

// Função para deletar um registro
function deletarRegistro(index) {
    if (confirm('Tem certeza que deseja deletar este registro?')) {
        registros.splice(index, 1);
        atualizarPagina();
    }
}

// Gerar alguns dados iniciais para demonstração (opcional)
function inicializarDadosDemo() {
    registros = [
        { id: 1, nome: 'João Silva', ocupacao: 'Aluno', horario: '08:00' },
        { id: 2, nome: 'Maria Santos', ocupacao: 'Professor', horario: '09:30' },
        { id: 3, nome: 'Carlos Oliveira', ocupacao: 'Técnico', horario: '14:00' },
        { id: 4, nome: 'Ana Costa', ocupacao: 'Aluno', horario: '15:45' },
        { id: 5, nome: 'Pedro Ferreira', ocupacao: 'Professor', horario: '10:00' }
    ];
    atualizarPagina();
}

// Descomente a linha abaixo para carregar dados de demonstração
// inicializarDadosDemo();

// Inicializar a página
atualizarPagina();
