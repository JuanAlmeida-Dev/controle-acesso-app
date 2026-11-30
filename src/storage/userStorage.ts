import AsyncStorage from '@react-native-async-storage/async-storage';

import { User } from '../types/user';

const STORAGE_KEY = '@users';

const SEED_USERS: User[] = [
  { id: 'seed-1', name: 'Uedson Reis', login: 'uedsonreis', password: '123456' },
  { id: 'seed-2', name: 'Fulano de Tal', login: 'fulanotal', password: '123456' },
  { id: 'seed-3', name: 'Heitor Reis', login: 'heitorreis', password: '123456' },
];

async function readUsers(): Promise<User[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? (parsed as User[]) : [];
  } catch {
    return [];
  }
}

async function writeUsers(users: User[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Lista os usuários salvos. Se não houver nenhum, grava os usuários de exemplo. */
export async function listUsers(): Promise<User[]> {
  const users = await readUsers();
  if (users.length === 0) {
    await writeUsers(SEED_USERS);
    return [...SEED_USERS];
  }
  return users;
}

export async function getUser(id: string): Promise<User | undefined> {
  const users = await listUsers();
  return users.find((user) => user.id === id);
}

/** Cria o usuário se não tiver id; atualiza se tiver. Retorna o usuário salvo. */
export async function saveUser(data: Omit<User, 'id'> & { id?: string }): Promise<User> {
  const users = await listUsers();

  if (!data.id) {
    const created: User = { ...data, id: generateId() };
    await writeUsers([...users, created]);
    return created;
  }

  const updated: User = { ...data, id: data.id };
  const exists = users.some((user) => user.id === updated.id);
  await writeUsers(
    exists ? users.map((user) => (user.id === updated.id ? updated : user)) : [...users, updated],
  );
  return updated;
}

export async function deleteUser(id: string): Promise<void> {
  const users = await listUsers();
  await writeUsers(users.filter((user) => user.id !== id));
}
