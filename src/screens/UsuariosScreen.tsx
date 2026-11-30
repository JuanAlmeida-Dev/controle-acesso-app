import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useLayoutEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../navigation/AppNavigator';
import { listUsers } from '../storage/userStorage';
import type { User } from '../types/user';

type Props = NativeStackScreenProps<RootStackParamList, 'Usuarios'>;

export default function UsuariosScreen({ navigation }: Props) {
  const [users, setUsers] = useState<User[]>([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Pressable onPress={() => navigation.replace('Login')} hitSlop={8}>
          <Text style={styles.headerButton}>Sair</Text>
        </Pressable>
      ),
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate('UsuarioForm')} hitSlop={8}>
          <Text style={styles.headerButton}>Novo usuário</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      listUsers().then((data) => {
        if (active) setUsers(data);
      });
      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <FlatList
      style={styles.list}
      data={users}
      keyExtractor={(user) => user.id}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={<Text style={styles.empty}>Nenhum usuário cadastrado.</Text>}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('UsuarioForm', { id: item.id })}
        >
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.login}>{item.login}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: '#fff' },
  item: { paddingVertical: 14, paddingHorizontal: 16 },
  name: { fontSize: 17, fontWeight: '600' },
  login: { fontSize: 14, color: '#666', marginTop: 2 },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: '#ddd' },
  empty: { textAlign: 'center', marginTop: 32, color: '#888' },
  headerButton: { color: '#1565c0', fontSize: 16 },
});
