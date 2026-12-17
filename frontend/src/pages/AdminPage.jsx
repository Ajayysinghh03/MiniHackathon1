import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { Layout, Message, StatusBadge, formatDate } from '../ui.jsx'

const NEXT = { PENDING: 'IN_PROGRESS', IN_PROGRESS: 'RESOLVED' }
const NEXT_LABEL = { PENDING: 'Start work', IN_PROGRESS: 'Mark resolved' }

export default function AdminPage({ user }) {
    const [stats, setStats] = useState(null)
    const [complaints, setComplaints] = useState([])
    const [staff, setStaff] = useState([])
    const [categories, setCategories] = useState([])
    const [filter, setFilter] = useState('ALL')
    const [newCat, setNewCat] = useState({ name: '', description: '' })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    async function load() {
        try {
            const [s, c, st, cats] = await Promise.all([
                api.dashboard(),
                api.complaints(),
                api.staff(),
                api.categories(),
            ])
            setStats(s)
            setComplaints(c)
            setStaff(st)
            setCategories(cats)
        } catch (err) {
            setError(err.message)
        }
    }

    useEffect(() => {
        load()
    }, [])

    async function run(action, okMessage) {
        setError('')
        setSuccess('')
        try {
            await action()
            if (okMessage) setSuccess(okMessage)
            await load()
        } catch (err) {
            setError(err.message)
        }
    }

    function assign(complaint, staffId) {
        if (!staffId) return
        run(() => api.assign(complaint.id, Number(staffId)), `${complaint.complaintCode} assigned`)
    }

    function advance(complaint) {
        const next = NEXT[complaint.status]
        if (!next) return
        run(() => api.updateStatus(complaint.id, next), `${complaint.complaintCode} is now ${next.replace('_', ' ').toLowerCase()}`)
    }

    function addCategory(e) {
        e.preventDefault()
        run(async () => {
            await api.addCategory(newCat.name, newCat.description)
            setNewCat({ name: '', description: '' })
        }, 'Category added')
    }

    function removeCategory(cat) {
        if (!window.confirm(`Delete category "${cat.name}"?`)) return
        run(() => api.deleteCategory(cat.id), 'Category deleted')
    }

    const visible = filter === 'ALL' ? complaints : complaints.filter((c) => c.status === filter)

    return (
        <Layout user={user} title="Admin Dashboard">
            <Message>{error}</Message>
            <Message type="success">{success}</Message>

            {stats && (
                <div className="stats">
                    <div className="stat">
                        <span>{stats.totalComplaints}</span>Total complaints
                    </div>
                    <div className="stat s-pending">
                        <span>{stats.pending}</span>Pending
                    </div>
                    <div className="stat s-progress">
                        <span>{stats.inProgress}</span>In progress
                    </div>
                    <div className="stat s-resolved">
                        <span>{stats.resolved}</span>Resolved
                    </div>
                    <div className="stat">
                        <span>{stats.resolutionPercentage}%</span>Resolution rate
                    </div>
                </div>
            )}

            <div className="card">
                <div className="row-between">
                    <h2>All complaints</h2>
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter">
                        <option value="ALL">All statuses</option>
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In progress</option>
                        <option value="RESOLVED">Resolved</option>
                    </select>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Complaint</th>
                            <th>Category</th>
                            <th>Student</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Assign to</th>
                            <th>Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {visible.length === 0 && (
                            <tr>
                                <td colSpan={8} className="muted">
                                    No complaints.
                                </td>
                            </tr>
                        )}
                        {visible.map((c) => (
                            <tr key={c.id}>
                                <td>{c.complaintCode}</td>
                                <td>
                                    <strong>{c.title}</strong>
                                    <small>{c.location}</small>
                                </td>
                                <td>{c.categoryName}</td>
                                <td>{c.studentName}</td>
                                <td>{formatDate(c.createdAt)}</td>
                                <td>
                                    <StatusBadge status={c.status} />
                                </td>
                                <td>
                                    {c.status === 'RESOLVED' ? (
                                        c.assignedStaffName || '-'
                                    ) : (
                                        <select value={c.assignedStaffId || ''} onChange={(e) => assign(c, e.target.value)}>
                                            <option value="">Unassigned</option>
                                            {staff.map((s) => (
                                                <option key={s.id} value={s.id}>
                                                    {s.name}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </td>
                                <td>
                                    {NEXT[c.status] ? (
                                        <button className="btn btn-small" onClick={() => advance(c)}>
                                            {NEXT_LABEL[c.status]}
                                        </button>
                                    ) : (
                                        '-'
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="card">
                <h2>Manage categories</h2>
                <form className="inline-form" onSubmit={addCategory}>
                    <input
                        placeholder="Category name"
                        value={newCat.name}
                        onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                        required
                    />
                    <input
                        placeholder="Description (optional)"
                        value={newCat.description}
                        onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
                    />
                    <button className="btn">Add</button>
                </form>
                <ul className="list plain">
                    {categories.map((c) => (
                        <li key={c.id}>
                            <div>
                                <strong>{c.name}</strong>
                                <small>{c.description}</small>
                            </div>
                            <button className="btn btn-danger btn-small" onClick={() => removeCategory(c)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </Layout>
    )
}