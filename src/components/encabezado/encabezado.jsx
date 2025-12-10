import React from 'react';
import { Link } from 'react-router-dom';
import './encabezado.css';

const Encabezado = () => {
    return (
         <header>
            <div className="agruparNav">
                <nav>
                    <ul>
                        <button className='botonesInicio'>
                            <Link to="/">Inicio</Link>
                        </button>
                        <button className='botonesInicio'>
                            <Link to="/tecnologia">Tecnología</Link>
                        </button>
                        <button className='botonesInicio'>
                            <Link to="/tecnologia">tros</Link>
                        </button>
                    </ul>
                </nav>
            </div>
        </header>
        
    );
};

export default Encabezado;