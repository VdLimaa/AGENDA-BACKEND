const express = require('express');
const cors = require('cors');

// Inicializa o aplicativo Express
const app = express();
const PORT = 3001; // A porta onde nosso backend vai rodar

// --- Middlewares ---
// Permite que o frontend (React) acesse nossa API
app.use(cors()); 
// Permite que o servidor entenda o formato JSON enviado nas requisições
app.use(express.json());


class Compromisso {
    constructor(titulo, data, local, horario) {
        this.titulo = titulo;
        this.data = data;
        this.local = local;
        this.horario = horario;
    }

    descrever () {
        
       return( `Os atributos são: ${this.titulo},${this.data}, ${this.local}, ${this.horario}. `)
        
        
    } 
}

// --- "Banco de Dados" em memória ---
let compromissosDB = [];
let proximoId = 1;

// --- API (Endpoints) ---

// c = new Compromisso("Corta o cabelo", "25/11/2025", "Salão", "15:30");

// console.log(c.descrever())

// Rota POST para CRIAR um novo compromisso
app.post('/compromissos', (req, res) => {
    // 1. Recebe os dados do corpo (body) da requisição (enviados pelo React)
    const { titulo, local, dataInicio } = req.body;

    // 2. Validação simples
    if (!titulo || !local || !dataInicio) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    // 3. Cria um novo objeto Compromisso
    const novoCompromisso = new Compromisso(proximoId++, titulo, local, dataInicio);

    // 4. "Salva" no nosso banco de dados em memória
    compromissosDB.push(novoCompromisso);
    
    console.log("Compromisso adicionado:", novoCompromisso.descrever());

    // 5. Retorna o objeto criado para o frontend
    res.status(201).json(novoCompromisso);
});

app.get('/compromissos', (req, res) => {
    res.json(compromissosDB);
});


app.listen(PORT, () => {
    console.log(`Servidor backend rodando na porta ${PORT}`);
});