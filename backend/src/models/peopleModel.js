const pool = require('../config/db');

async function getAllPeople() {
  const query = 'SELECT id, full_name, email, created_at, updated_at FROM people ORDER BY id ASC';
  const { rows } = await pool.query(query);
  return rows;
}

async function getPersonById(id) {
  const query = 'SELECT id, full_name, email, created_at, updated_at FROM people WHERE id = $1';
  const { rows } = await pool.query(query, [id]);
  return rows[0] || null;
}

async function createPerson({ full_name, email }) {
  const query = `
    INSERT INTO people (full_name, email)
    VALUES ($1, $2)
    RETURNING id, full_name, email, created_at, updated_at
  `;
  const { rows } = await pool.query(query, [full_name.trim(), email.trim().toLowerCase()]);
  return rows[0];
}

async function updatePerson(id, { full_name, email }) {
  const query = `
    UPDATE people
    SET full_name = $1, email = $2
    WHERE id = $3
    RETURNING id, full_name, email, created_at, updated_at
  `;
  const { rows } = await pool.query(query, [full_name.trim(), email.trim().toLowerCase(), id]);
  return rows[0] || null;
}

async function deletePerson(id) {
  const query = 'DELETE FROM people WHERE id = $1 RETURNING id, full_name, email';
  const { rows } = await pool.query(query, [id]);
  return rows[0] || null;
}

module.exports = {
  getAllPeople,
  getPersonById,
  createPerson,
  updatePerson,
  deletePerson,
};
