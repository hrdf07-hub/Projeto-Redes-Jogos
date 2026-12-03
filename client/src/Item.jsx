
import React, { useState } from 'react'

function Item({ jogo, onDelete }) {
  const [erro, setErro] = useState('')
  const [aApagar, setAApagar] = useState(false)

  async function apagar() {
    const confirmar = window.confirm(
      `Tens a certeza de que queres apagar ${jogo.name}?`
    )

    if (!confirmar) return

    setErro('')
    setAApagar(true)

    try {
      await onDelete(jogo.id)
    } catch (error) {
      setErro(error.message)
    } finally {
      setAApagar(false)
    }
  }

  return (
    <article className="cartao">
      <div className="cartao-topo">
        <span className="id-jogo">JOGO #{jogo.id}</span>
        <span className="plataforma">{jogo.platform}</span>
      </div>

      <h3>{jogo.name}</h3>

      <p>
        <strong>Horas jogadas:</strong> {jogo.hours}
      </p>

      {erro && <p className="mensagem erro">{erro}</p>}

      <button
        className="botao-apagar"
        type="button"
        onClick={apagar}
        disabled={aApagar}
      >
        {aApagar ? 'A apagar...' : 'Apagar'}
      </button>
    </article>
  )
}

export default Item
