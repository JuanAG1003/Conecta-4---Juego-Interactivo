import { useRef, useState } from 'react'
import './App.css'

import { Board } from './components/Board/Board.jsx'
import { turns } from './constans.js'
import { isWinner } from './logic/app.js'

function App () {
  const [board, setBoard] = useState(Array(7).fill(Array(6).fill(null)))
  const [turn, setTurn] = useState(turns.red)
  const [distance, setDistance] = useState('0px')
  const columnas = Array.from({ length: 7 })
  const squareRef = useRef({})

  const updateBoard = (colIndex) => {
    // actualizar tablero
    const newBoard = [...board]

    const rowIndex = newBoard[colIndex].findLastIndex(e => e === null)
    if (rowIndex === -1) return
    const newRow = newBoard[colIndex].map((e, i) =>
      i === rowIndex ? turn : e
    )
    // console.log(newBoard)
    newBoard[colIndex] = newRow
    setBoard(newBoard)

    // actualizar turno
    const newTurn = turn === turns.red ? turns.yellow : turns.red
    setTurn(newTurn)

    // calcular distancia para la animacion
    if (squareRef.current[`${colIndex}-${rowIndex}`]) {
      const rect = squareRef.current[`${colIndex}-${rowIndex}`].getBoundingClientRect()
      const calcularTecho = -(rect.top + rect.height)
      setDistance(`${calcularTecho}px`)
    }

    // checar ganador por columna
    console.log(isWinner(newBoard, colIndex, rowIndex))
  }

  return (
    <main className='board'>
      <h1>Conecta 4</h1>
      <Board
        board={board}
        updateBoard={updateBoard}
        distance={distance}
        columnas={columnas}
        ref={squareRef}
      />

    </main>
  )
}

export default App
