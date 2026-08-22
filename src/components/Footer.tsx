import { env } from '../config/env'

export default function Footer() {
  if (!env.ownerNames) return null

  return (
    <footer className="footer">
      <p className="footer__names">{env.ownerNames}</p>
    </footer>
  )
}
