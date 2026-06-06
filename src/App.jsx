import { useState } from 'react'
import Exercicio01 from './exercicios/Exercicio01'
import Exercicio02 from './exercicios/Exercicio02'
import Exercicio03 from './exercicios/Exercicio03'
import Exercicio04 from './exercicios/Exercicio04'
import Exercicio05 from './exercicios/Exercicio05'
import Exercicio06 from './exercicios/Exercicio06'
import Exercicio07 from './exercicios/Exercicio07'
import Exercicio08 from './exercicios/Exercicio08'
import Exercicio09 from './exercicios/Exercicio09'
import Exercicio10 from './exercicios/Exercicio10'
import Exercicio11 from './exercicios/Exercicio11'
import Exercicio12 from './exercicios/Exercicio12'
import Exercicio13 from './exercicios/Exercicio13'
import Exercicio14 from './exercicios/Exercicio14'
import Exercicio15 from './exercicios/Exercicio15'

const exercicios = [
  { num: 1,  titulo: 'Mostrar uma variável',        componente: <Exercicio01 /> },
  { num: 2,  titulo: 'Mostrar idade',               componente: <Exercicio02 /> },
  { num: 3,  titulo: 'Soma de dois números',        componente: <Exercicio03 /> },
  { num: 4,  titulo: 'Cidade e país',               componente: <Exercicio04 /> },
  { num: 5,  titulo: 'Variável booleana',           componente: <Exercicio05 /> },
  { num: 6,  titulo: 'Informações de uma pessoa',   componente: <Exercicio06 /> },
  { num: 7,  titulo: 'Preço de produto',            componente: <Exercicio07 /> },
  { num: 8,  titulo: 'Saudação',                    componente: <Exercicio08 /> },
  { num: 9,  titulo: 'Multiplicação',               componente: <Exercicio09 /> },
  { num: 10, titulo: 'Ano atual',                   componente: <Exercicio10 /> },
  { num: 11, titulo: 'Frase com 3 variáveis',       componente: <Exercicio11 /> },
  { num: 12, titulo: 'Calcular idade aproximada',   componente: <Exercicio12 /> },
  { num: 13, titulo: 'Número favorito',             componente: <Exercicio13 /> },
  { num: 14, titulo: 'Temperatura',                 componente: <Exercicio14 /> },
  { num: 15, titulo: 'Mini perfil',                 componente: <Exercicio15 /> },
]

function App() {
  const [ativo, setAtivo] = useState(0)
  const ex = exercicios[ativo]

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="logo-badge">⚛</span>
          <div>
            <p className="logo-title">Exercícios</p>
            <p className="logo-sub">ReactJS · Iniciante</p>
          </div>
        </div>
        <nav className="nav-list">
          {exercicios.map((e, i) => (
            <button
              key={e.num}
              className={`nav-item ${ativo === i ? 'nav-item--active' : ''}`}
              onClick={() => setAtivo(i)}
            >
              <span className="nav-num">{String(e.num).padStart(2, '0')}</span>
              <span className="nav-label">{e.titulo}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="content">
        <div className="content-inner">
          <div className="ex-header">
            <span className="ex-badge">Exercício {String(ex.num).padStart(2, '0')}</span>
            <h1 className="ex-title">{ex.titulo}</h1>
          </div>

          <div className="ex-output">
            <p className="output-label">▶ Saída</p>
            <div className="output-body">
              {ex.componente}
            </div>
          </div>

          <div className="ex-nav">
            <button
              className="btn-nav"
              disabled={ativo === 0}
              onClick={() => setAtivo(a => a - 1)}
            >
              ← Anterior
            </button>
            <span className="ex-counter">{ativo + 1} / {exercicios.length}</span>
            <button
              className="btn-nav"
              disabled={ativo === exercicios.length - 1}
              onClick={() => setAtivo(a => a + 1)}
            >
              Próximo →
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
