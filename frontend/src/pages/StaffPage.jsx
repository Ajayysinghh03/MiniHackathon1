import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { Layout, Message, StatusBadge, formatDate } from '../ui.jsx'

export default function StaffPage({ user }) {
    const [tasks, setTasks] = useState([])
    const [remarks, setRemarks] = useState({})
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    async function load() {
        try {
            setTasks(await api.complaints())
        } catch (err) {
            setError(err.message)
        }
    }

    useEffect(() => {
        load()
    }, [])

    async function update(task, status) {
        setError('')
        setSuccess('')
        try {
            await api.updateStatus(task.id, status, remarks[task.id])
            setSuccess(`${task.complaintCode} updated`)
            await load()
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <Layout user={user} title="Assigned Tasks">
            <Message>{error}</Message>
            <Message type="success">{success}</Message>

            {tasks.length === 0 && <div className="card muted">No complaints are assigned to you yet.</div>}

            <div className="task-grid">
                {tasks.map((t) => (
                    <div className="card" key={t.id}>
                        <div className="row-between">
                            <strong>{t.title}</strong>
                            <StatusBadge status={t.status} />
                        </div>
                        <small className="muted">
                            {t.complaintCode} &middot; {t.categoryName}
                        </small>
                        <p>{t.description}</p>
                        <p className="muted">
                            Location: {t.location}
                            <br />
                            Reported by {t.studentName} on {formatDate(t.createdAt)}
                        </p>

                        {t.status === 'RESOLVED' ? (
                            <p className="resolved-note">Resolved{t.resolutionRemarks ? `: ${t.resolutionRemarks}` : ''}</p>
                        ) : (
                            <>
                <textarea
                    rows={2}
                    placeholder="Resolution remarks"
                    value={remarks[t.id] || ''}
                    onChange={(e) => setRemarks({ ...remarks, [t.id]: e.target.value })}
                />
                                {t.status === 'PENDING' && (
                                    <button className="btn" onClick={() => update(t, 'IN_PROGRESS')}>
                                        Start work
                                    </button>
                                )}
                                {t.status === 'IN_PROGRESS' && (
                                    <button className="btn" onClick={() => update(t, 'RESOLVED')}>
                                        Mark as resolved
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </Layout>
    )
}