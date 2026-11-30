import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

import type { RootStackParamList } from '../navigation/AppNavigator';
import { getUser, listUsers, saveUser } from '../storage/userStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'UsuarioForm'>;

export default function UsuarioFormScreen({ navigation, route }: Props) {
  const id = route.params?.id;

  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: id ? 'Editar usuário' : 'Novo usuário' });
    if (!id) return;

    let active = true;
    getUser(id).then((user) => {
      if (!active || !user) return;
      setName(user.name);
      setLogin(user.login);
      setPassword(user.password);
      setConfirmPassword(user.password);
    });
    return () => {
      active = false;
    };
  }, [id, navigation]);

  async function handleSave() {
    setError('');

    if (!name.trim() || !login.trim() || !password || !confirmPassword) {
      setError('Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não conferem.');
      return;
    }

    setSaving(true);
    try {
      const users = await listUsers();
      const duplicated = users.some((user) => user.login === login.trim() && user.id !== id);
      if (duplicated) {
        setError('Já existe um usuário com este login.');
        return;
      }

      await saveUser({ id, name: name.trim(), login: login.trim(), password });
      navigation.goBack();
    } catch {
      setError('Não foi possível salvar o usuário.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nome completo" />

      <Text style={styles.label}>Login</Text>
      <TextInput
        style={styles.input}
        value={login}
        onChangeText={setLogin}
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="Login de acesso"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        placeholder="Senha"
      />

      <Text style={styles.label}>Confirmar Senha</Text>
      <TextInput
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        autoCapitalize="none"
        placeholder="Repita a senha"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable
        style={[styles.button, saving && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  error: { color: '#c62828', marginBottom: 12, textAlign: 'center' },
  button: { backgroundColor: '#1565c0', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
