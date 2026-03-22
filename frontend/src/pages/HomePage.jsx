import React from 'react';
import { useState } from 'react';

const initialForm = {
  full_name: '',
  email: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function HomePage({ onCreate }) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.full_name.trim()) {
      nextErrors.full_name = 'Full name is required.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!validate()) {
      return;
    }

    try {
      setSaving(true);
      await onCreate(form);
      setForm(initialForm);
      setErrors({});
      setMessage({ type: 'success', text: 'Person added successfully.' });
    } catch (error) {
      if (error?.error === 'EMAIL_ALREADY_EXISTS') {
        setMessage({ type: 'error', text: 'This email already exists.' });
      } else if (error?.error === 'VALIDATION_ERROR') {
        setMessage({ type: 'error', text: 'Please correct the highlighted fields.' });
      } else {
        setMessage({ type: 'error', text: 'Something went wrong while saving.' });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="grid two-col">
      <article className="card hero-card">
        <p className="eyebrow">Assignment goal</p>
        <h2>Register new people and keep data in PostgreSQL.</h2>
        <p>
          This page focuses on creation. The second page shows the live list and supports update and delete actions.
        </p>
        <ul className="feature-list">
          <li>Client-side validation</li>
          <li>REST API integration</li>
          <li>Docker-ready frontend and backend</li>
        </ul>
      </article>

      <article className="card">
        <h2>Add New Person</h2>
        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Full Name
            <input
              type="text"
              value={form.full_name}
              onChange={(event) => setForm((prev) => ({ ...prev, full_name: event.target.value }))}
              placeholder="e.g. Ayse Kaya"
            />
            {errors.full_name ? <span className="field-error">{errors.full_name}</span> : null}
          </label>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="name@example.com"
            />
            {errors.email ? <span className="field-error">{errors.email}</span> : null}
          </label>

          <button type="submit" className="primary-btn" disabled={saving}>
            {saving ? 'Saving...' : 'Create Person'}
          </button>
        </form>

        {message ? <p className={message.type === 'success' ? 'status success' : 'status error'}>{message.text}</p> : null}
      </article>
    </section>
  );
}
