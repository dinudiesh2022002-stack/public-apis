import { Link } from 'react-router-dom'
import { useTitle } from '../components/ui.jsx'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="mesh-bg flex min-h-[80vh] items-center pt-24 text-center">
      <div className="container-x">
        <p className="text-[120px] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--color-blue)]">404</p>
        <h1 className="mt-4 text-[32px] font-semibold tracking-tight">This page took a day off.</h1>
        <Link to="/" className="btn-mint mt-8">Back to home</Link>
      </div>
    </section>
  )
}
