import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { Layout, Message, StatusBadge, formatDate } from '../ui.jsx';

export default function StaffPage({ user }) {
  const [tasks, setTasks] = useState([]);
  const [remarks, setRemarks] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function load() {
    try {
      const data = await api.complaints();
      setTasks(data);
      setRemarks((prev) => {
        const next = { ...prev };
        for (const t of data) {
          if (next[t.id] === undefined && t.resolutionRemarks) {
            next[t.id] = t.resolutionRemarks;
          }
        }
        return next;
      });
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function update(task, status) {
    setError('');
    setSuccess('');

    const note = (remarks[task.id] ?? '').trim();
    if (status === 'PENDING' && task.status === 'IN_PROGRESS' && !note) {
      setError(
        'Please enter what is required before marking the task as pending.',
      );
      return;
    }

    setSavingId(task.id);
    try {
      await api.updateStatus(task.id, status, note);
      setSuccess(
        `${task.complaintCode} updated to ${status.replace('_', ' ').toLowerCase()}`,
      );
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <Layout user={user} title="Assigned Tasks">
      <Message>{error}</Message>
      <Message type="success">{success}</Message>

      {tasks.length === 0 && (
        <div className="card muted">No complaints are assigned to you yet.</div>
      )}

      <div className="task-grid">
        {tasks.map((t) => {
          const isSaving = savingId === t.id;

          return (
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
                <p className="resolved-note">
                  Resolved
                  {t.resolutionRemarks ? `: ${t.resolutionRemarks}` : ''}
                </p>
              ) : (
                <>
                  <textarea
                    rows={2}
                    placeholder="Resolution remarks or items required to complete work"
                    value={remarks[t.id] || ''}
                    onChange={(e) =>
                      setRemarks({ ...remarks, [t.id]: e.target.value })
                    }
                  />

                  <div className="row-actions">
                    {t.status === 'PENDING' && (
                      <button
                        className="btn"
                        disabled={isSaving}
                        onClick={() => update(t, 'IN_PROGRESS')}
                      >
                        {isSaving ? 'Updating...' : 'Start work'}
                      </button>
                    )}

                    {t.status === 'IN_PROGRESS' && (
                      <>
                        <button
                          className="btn"
                          disabled={isSaving}
                          onClick={() => update(t, 'RESOLVED')}
                        >
                          {isSaving ? 'Updating...' : 'Mark as resolved'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          disabled={isSaving}
                          onClick={() => update(t, 'PENDING')}
                        >
                          Mark as pending
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
