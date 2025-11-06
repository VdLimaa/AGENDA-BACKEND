import {useState, React} from "react";
import styles from './FormCompromisso.module.css';

const API_URL = 'http://localhost:3001/compromissos';

function FormCompromisso({onCompromissoSalvo}){
    const [titulo, setTitulo] = useState('');
    const [local, setLocal] = useState('');
    const [data, setData] = useState('');
    const [hora, setHora] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();

        const dataInicioISO = `${data}T${hora}:00`;

        const novoCompromisso = {
            titulo: titulo,
            local: local,
            dataInicio: dataInicioISO
        };

        // Enviar os dados para o backend (Node.js)
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(novoCompromisso),
            });

            if (response.ok) {
                console.log('Compromisso salvo com sucesso!');
                // Limpar o formulário
                setTitulo('');
                setLocal('');
                setData('');
                setHora('');
                
                // Avisa o componente 'App.jsx' que salvou,
                // para que ele possa atualizar a lista!
                onCompromissoSalvo(); 
                
            } else {
                console.error('Erro ao salvar compromisso');
            }
        } catch (error) {
            console.error('Erro de rede:', error);
        }
    };

    // Note as mudanças:
    // - <form> usa 'onSubmit'
    // - 'class' vira 'className'
    // - 'for' vira 'htmlFor'
    // - 'value' e 'onChange' controlam cada input




    // Quando o utilizador digita a letra "R" no campo do título:

    // O evento onChange dispara.

    // A sua função (e) => ... é chamada, e o navegador passa o objeto e.

    // e.target aponta para o <input> do título.

    // e.target.value devolve o texto que está lá dentro, que é "R".

    // O seu código então executa setTitulo("R"), atualizando o estado do React.

    // Quando o utilizador digita a letra "e" a seguir:

    // O evento onChange dispara novamente.

    // e.target é o mesmo <input>.

    // e.target.value agora é "Re".

    // O seu código executa setTitulo("Re").
    return (
        <div className={styles.container}>
            <h1>📅 Adicionar Novo</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="titulo">Título:</label>
                    <input
                        type="text" id="titulo"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)} // "e.target.value"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="localizacao">Localização:</label>
                    <input
                        type="text" id="localizacao"
                        value={local}
                        onChange={(e) => setLocal(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="data">Data:</label>
                    <input
                        type="date" id="data"
                        value={data}
                        onChange={(e) => setData(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="hora">Hora:</label>
                    <input
                        type="time" id="hora"
                        value={hora}
                        onChange={(e) => setHora(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className={styles.button}>
                    Agendar
                </button>
            </form>
        </div>
    );

}

export default FormCompromisso;