import React from 'react';
import styles from './ListaCompromissos.module.css'; // Criaremos este ficheiro de estilos

// Este é um "componente burro" (dumb component).
// Ele só recebe dados (props) e exibe.
// Note que recebemos a 'lista' que veio do App.jsx
function ListaCompromissos({ lista }) {
    return (
        <div className={styles.container}>
            <h2>Meus Compromissos</h2>
            
            {/* Se a lista estiver vazia, mostra uma mensagem */}
            {lista.length === 0 && <p>Nenhum compromisso agendado.</p>}
            
            <ul className={styles.listaUl}>
                {/* Usamos .map() para transformar cada objeto do array
                  em um elemento HTML <li> 
                */}
                {lista.map(compromisso => (
                    <li key={compromisso.id} className={styles.itemLi}>
                        <strong>{compromisso.titulo}</strong>
                        <p>Local: {compromisso.local}</p>
                        <p>Data: {new Date(compromisso.data).toLocaleString('pt-BR')}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListaCompromissos;