import { forwardRef } from 'react'
import styles from './Square.module.css'

export const Square = forwardRef(({ children, updateBoard, colIndex }, ref) => {
  const handleClick = () => {
    updateBoard(colIndex)
  }

  return (
    <div
      ref={ref}
      className={styles.square}
      onClick={handleClick}
    >
      {children}
    </div>
  )
})
