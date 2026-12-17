import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { Layout, Message, StatusBadge, formatDate } from '../ui.jsx'

const EMPTY = { title: '', description: '', location: '', categoryId: '' }

export default function StudentPage({ user }) {
    const [categories, setCategories] = useState([])
    const [complaints, setComplaints] = useState([])
    const [form, setForm] = useState(EMPTY)
    const [search, setSearch] = useState('')
    const [selected, setSelected] = useState(null)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [saving, setSaving] = useState(false)

    async function load() {
        try {
            const [cats, list] = await Promise.all([api.categories(), api.complaints()])
            setCategories(cats)
            setComplaints(list)
        } catch (err) {
            setError(err.message)
        }
    }

    useEffect(() => {
        load()
    }, [])

    function change(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function submit(e) {
        e.preventDefault()
        setError('')
        setSuccess('')
        setSaving(true)
        try {
            const created = await api.createComplaint({ ...form, categoryId: Number(form.categoryId) })
            setSuccess(`Complaint submitted. Your complaint ID is ${created.complaintCode}`)
            setForm(EMPTY)
            await load()
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    const q = search.trim().toLowerCase()
    const visible = q
        ? complaints.filter(
            (c) => c.complaintCode.toLowerCase().includes(q) || c.title.toLowerCase().includes(q),
        )
        : complaints

    return (
        <Layout user={user} title="Student Dashboard">
            <div className="grid-2">
                <form className="card" onSubmit={submit}>
                    <h2>Submit a complaint</h2>
                    <Message>{error}</Message>
                    <Message type="success">{success}</Message>

                    <label>Category</label>
                    <select name="categoryId" value={form.categoryId} onChange={change} required>
                        <option value="">Select category</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>

                    <label>Title</label>
                    <input name="title" value={form.title} onChange={change} placeholder="e.g. Projector not working" required />

                    <label>Location</label>
                    <input name="location" value={form.location} onChange={change} placeholder="e.g. Block B, Room 204" required />

                    <label>Description</label>
                    <textarea name="description" rows={4} value={form.description} onChange={change} required />

                    <button className="btn" disabled={saving}>
                        {saving ? 'Submitting...' : 'Submit complaint'}
                    </button>
                </form>

                <div className="card">
                    <h2>Track complaint</h2>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by complaint ID or title"
                    />

                    {selected ? (
                        <div className="detail">
                            <button className="link" onClick={() => setSelected(null)}>
                                &larr; Back to list
                            </button>
                            <h3>
                                {selected.title} <StatusBadge status={selected.status} />
                            </h3>
                            <dl>
                                <dt>Complaint ID</dt>
                                <dd>{selected.complaintCode}</dd>
                                <dt>Category</dt>
                                <dd>{selected.categoryName}</dd>
                                <dt>Location</dt>
                                <dd>{selected.location}</dd>
                                <dt>Description</dt>
                                <dd>{selected.description}</dd>
                                <dt>Assigned to</dt>
                                <dd>{selected.assignedStaffName || 'Not assigned yet'}</dd>
                                <dt>Submitted</dt>
                                <dd>{formatDate(selected.createdAt)}</dd>
                                <dt>Last updated</dt>
                                <dd>{formatDate(selected.updatedAt)}</dd>
                                {selected.resolutionRemarks && (
                                    <>
                                        <dt>Resolution remarks</dt>
                                        <dd>{selected.resolutionRemarks}</dd>
                                    </>
                                )}
                            </dl>
                        </div>
                    ) : (
                        <ul className="list">
                            {visible.length === 0 && <li className="muted">No complaints found.</li>}
                            {visible.map((c) => (
                                <li key={c.id} onClick={() => setSelected(c)}>
                                    <div>
                                        <strong>{c.title}</strong>
                                        <small>
                                            {c.complaintCode} &middot; {formatDate(c.createdAt)}
                                        </small>
                                    </div>
                                    <StatusBadge status={c.status} />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </Layout>
    )
}