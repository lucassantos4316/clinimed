# 🏥 Clinimed - Sistema de Agendamento Online

Um sistema completo de agendamento de consultas e exames para clínicas médicas, desenvolvido com **HTML5, CSS3 e JavaScript Vanilla** (sem dependências externas).

## ✨ Características

- ✅ **100% Vanilla JavaScript** - Sem frameworks ou bibliotecas
- ✅ **Responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Calendário Interativo** - Seleção de datas com validação
- ✅ **Múltiplos Serviços** - Consultas e Exames
- ✅ **Dados Fictícios** - Especialidades, médicos e unidades pré-configurados
- ✅ **Persistência Local** - Agendamentos salvos no localStorage
- ✅ **Cancelamento e Reagendamento** - Gerenciamento completo de agendamentos
- ✅ **Design Moderno** - Cores que remetem à saúde (azul, verde, branco)
- ✅ **Bem Comentado** - Código fácil de entender e modificar

## 📁 Estrutura do Projeto

```
clinimed-html/
├── index.html          # Página principal (HTML semântico)
├── css/
│   └── style.css       # Estilos responsivos (CSS3)
├── js/
│   ├── dados.js        # Dados fictícios e funções auxiliares
│   └── script.js       # Lógica principal do sistema
├── assets/             # Pasta para imagens (opcional)
└── README.md           # Este arquivo
```

## 🚀 Como Usar

### 1. **Abrir o Projeto**

Simplesmente abra o arquivo `index.html` em um navegador:

```bash
# Windows - Clique duas vezes em index.html
# Ou abra pelo VS Code com Live Server
# Ou use um servidor local (Python, Node.js, etc)
```

### 2. **Fluxo de Agendamento**

O sistema segue 5 passos:

1. **Escolher Tipo** - Consulta ou Exame
2. **Escolher Especialidade/Tipo de Exame** - Selecione a área desejada
3. **Escolher Profissional/Unidade** - Médico ou local do exame
4. **Escolher Data e Hora** - Calendário interativo com horários
5. **Confirmar Dados** - Preencha nome, CPF, telefone e email

### 3. **Gerenciar Agendamentos**

Na seção "Meus Agendamentos" você pode:
- Ver todos os agendamentos confirmados
- **Reagendar** - Escolher nova data/hora
- **Cancelar** - Cancelar um agendamento

## 📊 Dados Fictícios Inclusos

### Especialidades (Consultas)
- Cardiologia
- Dermatologia
- Oftalmologia
- Ortopedia
- Neurologia
- Ginecologia

### Tipos de Exames
- Hemograma
- Raio-X
- Ultrassom
- Eletrocardiograma
- Tomografia
- Ressonância Magnética

### Médicos
Cada especialidade tem 1-2 médicos com CRM e experiência

### Unidades
Cada tipo de exame tem 1-2 unidades com endereço e telefone

## 💾 Armazenamento de Dados

Os agendamentos são salvos no **localStorage** do navegador:
- Dados persistem enquanto o navegador não limpar o cache
- Para limpar: Abra DevTools (F12) → Application → Local Storage → Limpar

## 🎨 Customização

### Alterar Cores

Edite o arquivo `css/style.css` e procure por `:root`:

```css
:root {
    --primary-color: #007bff;      /* Azul principal */
    --success-color: #28a745;      /* Verde sucesso */
    --danger-color: #dc3545;       /* Vermelho perigo */
    /* ... outras cores ... */
}
```

### Adicionar Mais Especialidades

Edite `js/dados.js` e adicione à array `especialidades`:

```javascript
const especialidades = [
    // ... existentes ...
    {
        id: 7,
        nome: 'Sua Especialidade',
        descricao: 'Descrição'
    }
];
```

### Adicionar Mais Médicos

Edite `js/dados.js` e adicione à objeto `medicos`:

```javascript
const medicos = {
    7: [ // ID da especialidade
        {
            id: 701,
            nome: 'Dr. Seu Médico',
            crm: '123456',
            especialidade: 'Sua Especialidade',
            experiencia: '10 anos'
        }
    ]
};
```

## 📱 Responsividade

O design se adapta automaticamente para:
- **Desktop** (1200px+) - Layout completo
- **Tablet** (768px - 1199px) - Layout ajustado
- **Mobile** (até 767px) - Layout otimizado para toque

## 🔍 Validações Implementadas

- ✅ CPF com formato (000.000.000-00)
- ✅ Email válido
- ✅ Telefone obrigatório
- ✅ Datas no passado desabilitadas
- ✅ Horários apenas em dias úteis
- ✅ Confirmação antes de cancelar

## 📝 Comentários no Código

O código JavaScript está bem comentado com:
- Descrição de cada função
- Explicação da lógica
- Exemplos de uso

Procure por comentários como:
```javascript
/**
 * Descrição da função
 * @param {tipo} nome - Descrição do parâmetro
 */
```

## 🌐 Deploy

Para colocar online, você pode usar:

1. **GitHub Pages** (gratuito)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Netlify** (arrastar e soltar)
   - Acesse netlify.com
   - Arraste a pasta do projeto

3. **Vercel** (gratuito)
   - Acesse vercel.com
   - Conecte seu repositório GitHub

4. **Servidor Web** (Apache, Nginx, etc)
   - Copie os arquivos para o servidor
   - Acesse via URL

## 🐛 Troubleshooting

### "Agendamentos não salvam"
- Verifique se o localStorage está habilitado
- Limpe o cache do navegador
- Tente em modo anônimo/privado

### "Calendário não aparece"
- Verifique o console (F12) por erros
- Certifique-se que `dados.js` é carregado antes de `script.js`

### "Estilos não carregam"
- Verifique se `style.css` está no caminho correto
- Recarregue a página (Ctrl + F5)

## 📄 Licença

Este projeto é livre para uso pessoal e comercial.

## 👨‍💻 Autor

Desenvolvido como um sistema de agendamento completo em Vanilla JavaScript.

---

**Dúvidas ou sugestões?** Modifique o código livremente! 🎉
