import React, { useEffect, useState, useMemo } from 'react'
import Item from './Item.jsx'
import Formulario from './Formulario.jsx'
const API_URL = 'http://localhost:3001/api/jogos'

function App() {
  const [jogos, setJogos] = useState([])
  const [loading, setLoading] = useState(true)
  const [erroGet, setErroGet] = useState('')
  const [pesquisa, setPesquisa] = useState('')
  const [filtro, setFiltro] = useState('Todas')

  async function carregarJogos() {
    setLoading(true); setErroGet('')
    try {
      const resposta = await fetch(API_URL)
      if (!resposta.ok) throw new Error()
      setJogos(await resposta.json())
    } catch { setErroGet('Não foi possível carregar os jogos. Confirma se o servidor está ligado.') }
    finally { setLoading(false) }
  }
  useEffect(() => { carregarJogos() }, [])

  async function adicionarJogo(dados) {
    const resposta = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
    const resultado = await resposta.json()
    if (!resposta.ok) throw new Error(resultado.error || 'Não foi possível adicionar o jogo.')
    setJogos(lista => [...lista, resultado])
  }

  async function apagarJogo(id) {
    const resposta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    if (resposta.status === 404) throw new Error('Este jogo já não existe. Atualiza a lista.')
    if (!resposta.ok && resposta.status !== 204) throw new Error('Não foi possível apagar o jogo.')
    setJogos(lista => lista.filter(jogo => jogo.id !== id))
  }

  const plataformas = ['Todas', ...new Set(jogos.map(jogo => jogo.platform))]
  const jogosVisiveis = useMemo(() => jogos.filter(jogo => jogo.name.toLowerCase().includes(pesquisa.toLowerCase()) && (filtro === 'Todas' || jogo.platform === filtro)), [jogos, pesquisa, filtro])

  return <main className="container">
    <header className="cabecalho"><p className="etiqueta">COLEÇÃO PESSOAL</p><h1>Os meus jogos favoritos</h1><p className="subtitulo">Uma lista dos jogos que gosto de jogar.</p></header>
    <Formulario onAdicionar={adicionarJogo} />
    <section className="secao-lista">
      <div className="titulo-lista"><div><h2>Lista de jogos</h2><p>A mostrar {jogosVisiveis.length} de {jogos.length} jogos</p></div><button className="botao-secundario" onClick={carregarJogos} type="button">Atualizar</button></div>
      <div className="filtros"><input type="search" placeholder="Pesquisar pelo nome..." value={pesquisa} onChange={e => setPesquisa(e.target.value)} aria-label="Pesquisar jogos pelo nome"/><select value={filtro} onChange={e => setFiltro(e.target.value)} aria-label="Filtrar por plataforma">{plataformas.map(p => <option key={p} value={p}>{p}</option>)}</select></div>
      {loading && <p className="estado">A carregar jogos...</p>}
      {!loading && erroGet && <p className="mensagem erro">{erroGet}</p>}
      {!loading && !erroGet && jogosVisiveis.length === 0 && <p className="estado">Não foram encontrados jogos.</p>}
      {!loading && !erroGet && <div className="grelha">{jogosVisiveis.map(jogo => <Item key={jogo.id} jogo={jogo} onDelete={apagarJogo}/>)}</div>}
    </section>
    <footer>Projeto Final de Redes de Comunicação · Módulo 5</footer>
  </main>
}
export default App
