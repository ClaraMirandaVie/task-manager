import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
app.use(cors());
app.use(express.json());

// ajuste conforme seu MySQL
const pool = await mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'r00t',
  database: 'gerenciador_tarefas'
});

// GET todas
app.get('/tarefas', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM tarefas ORDER BY id DESC');
  res.json(rows);
});

// GET por id
app.get('/tarefas/:id', async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query('SELECT * FROM tarefas WHERE id=?', [id]);
  if (rows.length === 0) return res.status(404).json({ erro: 'Não encontrada' });
  res.json(rows[0]);
});

// POST nova
app.post('/tarefas', async (req, res) => {
  const { titulo, descricao } = req.body;
  if (!titulo) return res.status(400).json({ erro: 'Título obrigatório' });
  const [r] = await pool.query('INSERT INTO tarefas (titulo, descricao) VALUES (?, ?)', [titulo, descricao]);
  res.status(201).json({ id: r.insertId, titulo, descricao, concluida: 0 });
});

// PUT atualizar
app.put('/tarefas/:id', async (req, res) => {
  const { id } = req.params;
  const { titulo, descricao, concluida } = req.body;
  await pool.query(
    'UPDATE tarefas SET titulo=?, descricao=?, concluida=? WHERE id=?',
    [titulo, descricao, concluida ? 1 : 0, id]
  );
  res.json({ ok: true });
});

// DELETE excluir
app.delete('/tarefas/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM tarefas WHERE id=?', [id]);
  res.json({ ok: true });
});

app.listen(3000, () => console.log('API rodando em http://localhost:3000'));
