import React, { useState } from 'react'
function Formulario({ onAdicionar }) {
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState('PC')
  const [hours, setHours] = useState('')
  const [erro, setErro] = useState('')
  const [aEnviar, setAEnviar] = useState(false)
  async function submeter(evento) {
    evento.preventDefault(); setErro('')
    if (!name.trim()) return setErro('O nome do jogo é obrigatório.')
    if (hours === '' || !Number.isFinite(Number(hours)) || Number(hours) < 0) return setErro('As horas têm de ser um número igual ou superior a zero.')
    setAEnviar(true)
    try { await onAdicionar({ name: name.trim(), platform, hours: Number(hours) }); setName(''); setPlatform('PC'); setHours('') }
    catch (error) { setErro(error.message) }
    finally { setAEnviar(false) }
  }
  return <section className="painel formulario"><h2>Adicionar jogo</h2><form onSubmit={submeter}>
    <label>Nome do jogo<input value={name} onChange={e => setName(e.target.value)} placeholder="Ex.: Minecraft"/></label>
    <label>Plataforma<select value={platform} onChange={e => setPlatform(e.target.value)}><option>PC</option><option>PlayStation</option><option>Xbox</option><option>Nintendo Switch</option></select></label>
    <label>Horas jogadas<input type="number" min="0" step="1" value={hours} onChange={e => setHours(e.target.value)} placeholder="Ex.: 25"/></label>
    {erro && <p className="mensagem erro">{erro}</p>}<button className="botao-principal" type="submit" disabled={aEnviar}>{aEnviar ? 'A guardar...' : 'Adicionar jogo'}</button>
  </form></section>
}
export default Formulario
