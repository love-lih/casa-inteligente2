import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';


function Comodo() {
  const { comodoKey } = useParams();
  const [dados, setDados] = useState(null);

  useEffect(() => {
    fetch('/dadosResidencia.json')
      .then(res => res.json())
      .then(data => setDados(data));
  }, []);

  const handleChange = (comodoKey, dispositivoId, campo, valor) => {
    const novosDados = { ...dados };
    const disp = novosDados.residencia[comodoKey].dispositivos.find(d => d.id === dispositivoId);
    if (disp) {
      disp.estado[campo] = valor;
      setDados(novosDados);
    }
  };

  if (!dados) return <p>Carregando...</p>;

  const dispositivos = dados.residencia[comodoKey].dispositivos;

  return (

    <div className="container">
    <Link to="/" className="voltar">
        <FaArrowLeft style={{ marginRight: '8px' }} /> Voltar
    </Link>

      <h1>{dados.residencia[comodoKey].nome}</h1>
      <Link to="/" style={{ display: 'block', marginBottom: '20px', color: '#fff' }}>← Voltar</Link>

      {dispositivos.map(disp => (
  <div className="dispositivo" key={disp.id}>
    <h3>{disp.nome} <span>({disp.tipo})</span></h3>

    {/* Toggle switch no lugar do estado */}
    <div style={{ marginBottom: '10px' }}>
      <label className="switch">
        <input
          type="checkbox"
          checked={disp.estado.ligado}
          onChange={() => handleChange(comodoKey, disp.id, "ligado", !disp.estado.ligado)}
        />
        <span className="slider"></span>
      </label>
    </div>

    {/* Consumo em Watts */}
    <p>Consumo: {disp.estado.consumoWatts}W</p>

    {/* Reaplicar controles de luz, TV, ar condicionado e chuveiro do seu código original */}
  </div>
))}

    </div>
  );
}

export default Comodo;

