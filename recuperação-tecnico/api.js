// api.js
import axios from 'axios';

// usa variável do .env
const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
});

// GET todas as tarefas
export async function getTarefas() {
  try {
    const { data } = await api.get('/tarefas');
    return data;
  } catch (err) {
    console.error('Erro ao buscar tarefas', err?.response?.data || err.message);
    throw new Error('Falha ao carregar a lista de tarefas.');
  }
}

// GET tarefa por ID
export async function getTarefaPorId(id) {
  try {
    const { data } = await api.get(`/tarefas/${id}`);
    return data;
  } catch (err) {
    console.error('Erro ao buscar tarefa', err?.response?.data || err.message);
    throw new Error('Falha ao carregar os detalhes da tarefa.');
  }
}

// POST criar nova tarefa
export async function createTarefa({ titulo, descricao }) {
  try {
    const { data } = await api.post('/tarefas', { titulo, descricao });
    return data;
  } catch (err) {
    console.error('Erro ao criar tarefa', err?.response?.data || err.message);
    throw new Error('Falha ao criar a tarefa.');
  }
}

// PUT atualizar tarefa
export async function updateTarefa(id, { titulo, descricao, concluida }) {
  try {
    const { data } = await api.put(`/tarefas/${id}`, { titulo, descricao, concluida });
    return data;
  } catch (err) {
    console.error('Erro ao atualizar tarefa', err?.response?.data || err.message);
    throw new Error('Falha ao atualizar a tarefa.');
  }
}

// DELETE remover tarefa
export async function deleteTarefa(id) {
  try {
    const { data } = await api.delete(`/tarefas/${id}`);
    return data;
  } catch (err) {
    console.error('Erro ao deletar tarefa', err?.response?.data || err.message);
    throw new Error('Falha ao deletar a tarefa.');
  }
}
