import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [dados, setDados] = useState(null);

  useEffect(() => {
    fetch('/dadosResidencia.json')
      .then(res => res.json())
      .then(data => setDados(data));
  }, []);

  if (!dados) return <p>Carregando...</p>;

  const comodos = Object.keys(dados.residencia);

  return (
    <div className="container">
      <h1>Residência Inteligente</h1>
      <div className="comodos-grid">
        {comodos.map(key => (
          <Link key={key} to={`/comodo/${key}`} className="comodo-card">
            <h3>{dados.residencia[key].nome}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
