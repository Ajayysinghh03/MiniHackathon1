import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, saveSession } from '../api.js'
import { Message } from '../ui.jsx'

export default function Register() {
    const navigate = useNavigate()
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    function change(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function submit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const auth = await api.register(form.name.trim(), form.email.trim(), form.password)
            saveSession(auth)
            navigate('/student')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-wrap">
            <form className="card auth-card" onSubmit={submit}>
                <h1>Student Registration</h1>
                <p className="muted">Create an account to register complaints</p>

                <Message>{error}</Message>

                <label>Full name</label>
                <input name="name" value={form.name} onChange={change} required />

                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={change} required />

                <label>Password (min 6 characters)</label>
                <input name="password" type="password" minLength={6} value={form.password} onChange={change} required />

                <button className="btn" disabled={loading}>
                    {loading ? 'Creating...' : 'Register'}
                </button>

                <p className="muted center">
                    Already registered? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    )
}