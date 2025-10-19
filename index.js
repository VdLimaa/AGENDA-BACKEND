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
app.listen(PORT, () => {
    console.log(`Servidor backend rodando na porta ${PORT}`);
});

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



c = new Compromisso("Corta o cabelo", "25/11/2025", "Salão", "15:30");

console.log(c.descrever())

