import { useState, useMemo } from "react"

function UseMemo() {
  const [numeros, setNumeros] = useState([1, 2, 3])
  const [texto, setTexto] = useState('')

  const soma = useMemo( () => {
    console.log('Calculando soma...')

    return numeros.reduce( (acc, n) => acc + n, 0)
  }, [numeros])

  function adicionarNumero() {
    const novo = Math.floor(Math.random() * 10) + 1
    setNumeros([...numeros, novo])
  }

  return (
    <div>
      <h2>Exemplo de soma com useMemo</h2>

      <button onClick={adicionarNumero}>Adicionar número aleatório</button>
      <p>Lista: {numeros.join(', ')}</p>
      <p>Soma total: {soma}</p>

      <hr />

      <input 
        type="text"
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Digite algo (não recalcula a soma)"   
      />
      <p>Texto: {texto}</p>
    </div>
  )
}

export default UseMemo
