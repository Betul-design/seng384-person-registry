import React from 'react';
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PeoplePage from './pages/PeoplePage';
import { peopleApi } from './services/api';

export default function App() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState('Checking...');

  const loadPeople = async () => {
    const data = await peopleApi.getAll();
    setPeople(data);
  };

  useEffect(() => {
    async function bootstrap() {
      try {
        const health = await peopleApi.health();
        setBackendStatus(health.status);
        await loadPeople();
      } catch (error) {
        setBackendStatus('Unavailable');
      } finally {
        setLoading(false);
      }
    }

    bootstrap();
  }, []);

  const handleCreate = async (payload) => {
    await peopleApi.create(payload);
    await loadPeople();
  };

  const handleUpdate = async (id, payload) => {
    await peopleApi.update(id, payload);
    await loadPeople();
  };

  const handleDelete = async (id) => {
    await peopleApi.remove(id);
    await loadPeople();
  };

  return (
    <Layout>
      <section className="status-bar card compact">
        <div>
          <strong>Backend status:</strong> {backendStatus}
        </div>
        <div>
          <strong>API base URL:</strong> {import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}
        </div>
      </section>

      <Routes>
        <Route path="/" element={<HomePage onCreate={handleCreate} />} />
        <Route
          path="/people"
          element={
            <PeoplePage
              people={people}
              loading={loading}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
