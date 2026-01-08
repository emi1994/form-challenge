import type { FormHTMLAttributes, PropsWithChildren } from 'react'
import './Form.css'

type FormProps = PropsWithChildren<FormHTMLAttributes<HTMLFormElement>> & {
  title: string
  subtitle?: string
}

export default function Form({
  title,
  subtitle,
  children,
}: FormProps) {

  return (
    <form className="form-card">
      <div className="form-card__header">
        <h1 className="form-card__title">{title}</h1>
        {subtitle ? <p className="form-card__subtitle">{subtitle}</p> : null}
      </div>
      <div className="form-card__fields">{children}</div>
    </form>
  )
}
