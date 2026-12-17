import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, saveSession } from '../api.js'
import { Message } from '../ui.jsx'

export default function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function submit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const auth = await api.login(email.trim(), password)
            saveSession(auth)
            navigate(`/${auth.role.toLowerCase()}`)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-wrap">
            <form className="card auth-card" onSubmit={submit}>
                <h1>Smart Campus</h1>
                <p className="muted">Sign in to submit or manage complaints</p>

                <Message>{error}</Message>

                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                <button className="btn" disabled={loading}>
                    {loading ? 'Signing in...' : 'Login'}
                </button>

                <p className="muted center">
                    New student? <Link to="/register">Create an account</Link>
                </p>

                <div className="demo">
                    <strong>Demo accounts</strong>
                    <span>Admin: admin@campus.com / admin123</span>
                    <span>Staff: ravi@campus.com / staff123</span>
                    <span>Student: student@campus.com / student123</span>
                </div>
            </form>
        </div>
    )
}