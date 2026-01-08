import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import './Button.css'

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>

export default function Button({ children }: ButtonProps) {
  return (
    <button className="primary-button">
      {children}
    </button>
  )
}
