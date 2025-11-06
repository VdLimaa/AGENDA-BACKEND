import FormCompromisso from './componentes/FormCompromisso/FormCompromisso';
import React, { useState, useEffect } from 'react';
import ListaCompromissos from './componentes/ListaCompromisso/ListaCompromissos';

const API_URL = 'http://localhost:3001/compromissos';

function App() {
  // 'useState' para guardar a lista de compromissos que vem do backend
  const [compromissos, setCompromissos] = useState([]);

  // 'useEffect' é executado assim que o componente carrega
  // Vamos usá-lo para buscar os dados iniciais do backend
  useEffect(() => {
      fetchCompromissos();
  }, []); // O array vazio [] significa que isto só executa uma vez, no carregamento

  const fetchCompromissos = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setCompromissos(data);
        } catch (error) {
            console.error("Erro ao buscar compromissos:", error);
        }
    };

    // Esta função será chamada pelo FormCompromisso
    // depois que um novo item for salvo com sucesso.
    // Ela simplesmente manda buscar a lista atualizada.
    const handleCompromissoSalvo = () => {
        fetchCompromissos();
    };

    return (
        <main>
            {/* Passamos a função 'handleCompromissoSalvo' como uma "prop" para o formulário */}
            <FormCompromisso onCompromissoSalvo={handleCompromissoSalvo} />
            
            <hr /> 

            <ListaCompromissos lista={compromissos} />
        </main>
    );
}

export default App;