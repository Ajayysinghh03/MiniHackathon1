import { useNavigate } from 'react-router-dom'
import { clearSession } from './api.js'

export const STATUS_LABEL = {
    PENDING: 'Pending',
    IN_PROGRESS: 'In Progress',
    RESOLVED: 'Resolved',
}

export function StatusBadge({ status }) {
    return <span className={`badge badge-${status}`}>{STATUS_LABEL[status] || status}</span>
}

export function formatDate(value) {
    if (!value) return '-'
    const d = new Date(value)
    return isNaN(d) ? '-' : d.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
}

export function Layout({ user, title, children }) {
    const navigate = useNavigate()

    function logout() {
        clearSession()
        navigate('/login')
    }

    return (
        <div className="app">
            <header className="topbar">
                <div className="brand">
                    <span className="logo">SC</span>
                    <div>
                        <strong>Smart Campus</strong>
                        <small>Complaint Management System</small>
                    </div>
                </div>
                <div className="topbar-right">
          <span className="who">
            {user.name} <em>{user.role.toLowerCase()}</em>
          </span>
                    <button className="btn btn-ghost" onClick={logout}>
                        Log out
                    </button>
                </div>
            </header>
            <main className="container">
                <h1>{title}</h1>
                {children}
            </main>
        </div>
    )
}

export function Message({ type = 'error', children }) {
    if (!children) return null
    return <div className={`message message-${type}`}>{children}</div>
}