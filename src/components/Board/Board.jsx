import { Square } from '../Square/Square.jsx'
import { Discs } from '../Discs/Discs.jsx'
import styles from './Board.module.css'
import { forwardRef } from 'react'

export const Board = forwardRef(({ board, updateBoard, distance, columnas }, ref) => {
  return (
    <section className={styles.game}>
      {
        columnas.map((_, colIndex) => (
          <div key={colIndex} className={styles.colum}>
            {board[colIndex].map((color, rowIndex) => (
              <Square
                key={`${colIndex}${rowIndex}`}
                colIndex={colIndex}
                rowIndex={rowIndex}
                updateBoard={updateBoard}
                ref={(el) => (ref.current[`${colIndex}-${rowIndex}`] = el)}
              >
                {board[colIndex][rowIndex] &&
                  <Discs
                    distance={distance}
                    color={color}
                  />}
              </Square>
            ))}
          </div>
        ))
      }
    </section>
  )
})
