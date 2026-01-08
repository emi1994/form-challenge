import type { FormEvent } from 'react'
import Form from '../components/Form'
import Input from '../components/Input'
import Button from '../components/Button'
import './HomePage.css'

export default function HomePage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <main className="page">
      <section className="signup-shell">
        <Form title="Sign up" subtitle="Sign up to continue" onSubmit={handleSubmit}>
          <Input id="name" name="name" label="Name" />
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
          />
          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
          />
          <Button type="submit">Sign up</Button>
          <label className="remember">
            <input type="checkbox" defaultChecked />
            <span>Remember me</span>
          </label>
        </Form>
      </section>
    </main>
  )
}
