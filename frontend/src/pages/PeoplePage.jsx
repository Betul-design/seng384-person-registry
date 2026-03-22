import React from 'react';
import { useMemo, useState } from 'react';

const emptyEdit = { id: null, full_name: '', email: '' };

export default function PeoplePage({ people, loading, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(emptyEdit);
  const [feedback, setFeedback] = useState(null);
  const [workingId, setWorkingId] = useState(null);

  const totalCount = useMemo(() => people.length, [people]);

  const startEdit = (person) => {
    setFeedback(null);
    setEditing(person);
  };

  const cancelEdit = () => setEditing(emptyEdit);

  const saveEdit = async () => {
    try {
      setWorkingId(editing.id);
      await onUpdate(editing.id, {
        full_name: editing.full_name,
        email: editing.email,
      });
      setFeedback({ type: 'success', text: 'Record updated successfully.' });
      setEditing(emptyEdit);
    } catch (error) {
      const text = error?.error === 'EMAIL_ALREADY_EXISTS' ? 'Email already exists.' : 'Update failed.';
      setFeedback({ type: 'error', text });
    } finally {
      setWorkingId(null);
    }
  };

  const handleDelete = async (person) => {
    const confirmed = window.confirm(`Delete ${person.full_name}?`);
    if (!confirmed) return;

    try {
      setWorkingId(person.id);
      await onDelete(person.id);
      setFeedback({ type: 'success', text: 'Record deleted successfully.' });
    } catch (error) {
      setFeedback({ type: 'error', text: 'Delete failed.' });
    } finally {
      setWorkingId(null);
    }
  };

  return (
    <section className="card">
      <div className="section-header">
        <div>
          <p className="eyebrow">Live data</p>
          <h2>People List</h2>
        </div>
        <span className="badge">Total: {totalCount}</span>
      </div>

      {feedback ? <p className={feedback.type === 'success' ? 'status success' : 'status error'}>{feedback.text}</p> : null}

      {loading ? (
        <p>Loading people...</p>
      ) : people.length === 0 ? (
        <p>No people found yet.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {people.map((person) => {
                const isEditing = editing.id === person.id;
                const isBusy = workingId === person.id;

                return (
                  <tr key={person.id}>
                    <td>{person.id}</td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editing.full_name}
                          onChange={(event) => setEditing((prev) => ({ ...prev, full_name: event.target.value }))}
                        />
                      ) : (
                        person.full_name
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editing.email}
                          onChange={(event) => setEditing((prev) => ({ ...prev, email: event.target.value }))}
                        />
                      ) : (
                        person.email
                      )}
                    </td>
                    <td>
                      <div className="action-row">
                        {isEditing ? (
                          <>
                            <button className="primary-btn small" onClick={saveEdit} disabled={isBusy}>
                              Save
                            </button>
                            <button className="ghost-btn small" onClick={cancelEdit} disabled={isBusy}>
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button className="ghost-btn small" onClick={() => startEdit(person)} disabled={isBusy}>
                              Edit
                            </button>
                            <button className="danger-btn small" onClick={() => handleDelete(person)} disabled={isBusy}>
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
