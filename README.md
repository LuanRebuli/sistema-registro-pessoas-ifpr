# Sistema de Registro de Pessoas IFPR

<div align="center">

![Status](https://img.shields.io/badge/status-completo-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![HTML](https://img.shields.io/badge/HTML5-E34C26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**Prática Extra: Fundamentos de JavaScript**

Tecnólogo em Análise e Desenvolvimento | Disciplina: Desenvolvimento Web II

</div>

---

## 📋 Descrição

Aplicação web para gerenciar registros de pessoas do Instituto Federal do Paraná (IFPR), classificadas por ocupação: **Aluno**, **Professor** ou **Técnico**.

A aplicação demonstra conceitos fundamentais de JavaScript, incluindo manipulação do DOM, arrays de objetos, eventos e atualização dinâmica de conteúdo.

---

## ✨ Funcionalidades

- ✅ **Formulário Interativo** - Captura dados de ID, Nome, Ocupação e Horário
- ✅ **Armazenamento em Array** - Dados persistentes em memória (Array de Objetos)
- ✅ **Gráfico Dinâmico** - Exibe contagem de registros por ocupação em tempo real
- ✅ **Contador de Registros** - Título atualizado automaticamente
- ✅ **Validação de Entrada** - Previne envios vazios
- ✅ **Gerenciamento de Registros** - Visualizar e deletar registros
- ✅ **Design Responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Interface Moderna** - Layout limpo e intuitivo

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| HTML5 | - | Estrutura semântica da página |
| CSS3 | - | Estilização e layout responsivo com Grid |
| JavaScript (ES6+) | - | Lógica da aplicação e manipulação do DOM |

---

## 📁 Estrutura do Projeto

```
AtividadeJS/
├── index.html       # Estrutura HTML da aplicação
├── style.css        # Estilos CSS e layout responsivo
├── script.js        # Lógica JavaScript da aplicação
└── README.md        # Este arquivo
```

### Arquivos

#### **index.html**
- Header com título e informações
- Formulário para captura de dados
- Container para gráfico dinâmico
- Seção de lista de registros

#### **style.css**
- Layout Grid para disposição dos elementos
- Estilização do formulário e gráfico
- Paleta de cores: Aluno (Azul), Professor (Vermelho), Técnico (Verde)
- Media queries para responsividade

#### **script.js**
- Array `registros` para armazenar dados
- Funções para CRUD de registros
- Atualização dinâmica do gráfico e contador
- Validação de formulário

---

## 🚀 Como Usar

### 1. Abrir a Aplicação
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/AtividadeJS.git

# Acesse a pasta
cd AtividadeJS

# Abra o arquivo index.html no navegador
# Você pode usar Live Server ou simplesmente abrir o arquivo
```

### 2. Registrar uma Pessoa
1. Preencha os campos do formulário:
   - **ID**: Número identificador único
   - **Nome**: Nome completo da pessoa
   - **Ocupação**: Selecione Aluno, Professor ou Técnico
   - **Horário**: Hora em formato HH:MM

2. Clique em **"Salvar"**

3. O sistema irá:
   - Adicionar o registro ao array
   - Atualizar o contador no título
   - Atualizar o gráfico com a nova contagem
   - Limpar o formulário para novo registro

### 3. Visualizar Registros
- Os registros aparecem na seção abaixo do formulário e gráfico
- Cada registro mostra: ID, Nome, Ocupação e Horário

### 4. Deletar um Registro
- Clique no botão "Deletar" no card do registro
- Confirme a exclusão na janela de confirmação
- O sistema atualiza automaticamente

---

## 📊 Estrutura de Dados

Os registros são armazenados em um array de objetos JavaScript:

```javascript
const registros = [
  {
    id: 14,
    nome: "Gil Eduardo de Andrade",
    ocupacao: "Técnico",
    horario: "19:51"
  },
  {
    id: 1,
    nome: "João Silva",
    ocupacao: "Aluno",
    horario: "08:00"
  }
  // ... mais registros
];
```

---

## 🎨 Paleta de Cores

| Ocupação | Cor | Código Hex |
|----------|-----|-----------|
| Aluno | Azul | `#4169e1` |
| Professor | Vermelho | `#ff6b6b` |
| Técnico | Verde | `#51cf66` |

---

## 💡 Conceitos JavaScript Implementados

- **Arrays e Objetos** - Armazenamento e manipulação de dados
- **Manipulação do DOM** - `getElementById`, `querySelector`, `innerHTML`
- **Event Listeners** - `addEventListener`, `submit`
- **Métodos de Array** - `push()`, `splice()`, `forEach()`, `map()`
- **Spread Operator e Template Literals** - Sintaxe moderna
- **Funções** - Modularização e reutilização de código
- **Validação de Formulário** - Prevenção de dados inválidos

---

## 📱 Responsividade

A aplicação se adapta a diferentes tamanhos de tela:

- **Desktop** (> 768px): Layout Grid com formulário e gráfico lado a lado
- **Tablet/Mobile** (≤ 768px): Layout em coluna única para melhor visualização

---

## 🔧 Como Personalizar

### Adicionar Dados Iniciais
Descomente a função `inicializarDadosDemo()` no final do `script.js`:

```javascript
// Descomente a linha abaixo para carregar dados de demonstração
inicializarDadosDemo();
```

### Modificar Ocupações
Edite as opções do select em `index.html`:

```html
<select id="ocupacao">
  <option value="Aluno">Aluno</option>
  <option value="Professor">Professor</option>
  <option value="Técnico">Técnico</option>
  <!-- Adicione novas ocupações aqui -->
</select>
```

E atualize as cores em `style.css` conforme necessário.

---

## 📚 Disciplina e Contexto

**Instituição**: Instituto Federal do Paraná (IFPR)
**Campus**: Paranaguá
**Curso**: Tecnólogo em Análise e Desenvolvimento
**Disciplina**: Desenvolvimento Web II
**Tipo**: Prática Extra: Fundamentos de JavaScript
**Professor**: Gil Eduardo de Andrade

---

## 📝 Licença

Este projeto é fornecido como material educacional.

---

## 👨‍💻 Autor

Desenvolvido como atividade prática da disciplina de Desenvolvimento Web II.

---

## 📞 Suporte

Em caso de dúvidas ou problemas:
1. Verifique se todos os arquivos estão na mesma pasta
2. Certifique-se de que o navegador suporta JavaScript (ES6+)
3. Abra o console do navegador (F12) para verificar mensagens de erro

---

**Última atualização**: 2026-03-22

