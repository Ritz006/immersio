import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LockIcon, ShieldIcon, UserIcon } from '../../components/common/Icons'
import { useAuth } from '../../hooks/useAuth'
import { PATHS } from '../../router/paths'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const { loginAdmin } = useAuth()
  const [adminId, setAdminId] = useState('')
  const [secret, setSecret] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!loginAdmin(adminId, secret)) return setError('Enter your administrator ID and security clearance.')
    navigate(PATHS.adminDashboard)
  }

  return (
    <main className="admin-auth-shell">
      <div className="admin-auth-particles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
      </div>
      <div className="admin-auth-frame">
        <section className="admin-auth-card" aria-labelledby="admin-login-title">
          <div className="admin-auth-brand">
            <Link to={PATHS.home} id="admin-login-title">IMMERSIO</Link>
            <span>Analytical Core Authentication</span>
          </div>
          <form className="admin-auth-form" onSubmit={submit}>
            <label htmlFor="admin-id">ADMIN IDENTIFIER</label>
            <div className="admin-auth-input"><UserIcon className="size-4" /><input id="admin-id" value={adminId} onChange={(event) => setAdminId(event.target.value)} placeholder="ADMIN-001" autoComplete="username" /></div>
            <label htmlFor="access-key">SECURITY CLEARANCE</label>
            <div className="admin-auth-input"><LockIcon className="size-4" /><input id="access-key" type="password" value={secret} onChange={(event) => setSecret(event.target.value)} placeholder="Enter access key" autoComplete="current-password" /></div>
            {error && <p className="admin-auth-error">{error}</p>}
            <button type="submit" className="admin-auth-button">INITIALIZE SESSION <span aria-hidden="true">→</span></button>
          </form>
          <p className="admin-auth-security"><ShieldIcon className="size-3.5" />End-to-End Encrypted Secure Connection</p>
        </section>
      </div>
    </main>
  )
}
