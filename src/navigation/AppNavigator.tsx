import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import UsuarioFormScreen from '../screens/UsuarioFormScreen';
import UsuariosScreen from '../screens/UsuariosScreen';

export type RootStackParamList = {
  Login: undefined;
  Usuarios: undefined;
  UsuarioForm: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
        <Stack.Screen
          name="Usuarios"
          component={UsuariosScreen}
          options={{ title: 'Usuários', headerBackVisible: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="UsuarioForm"
          component={UsuarioFormScreen}
          options={{ title: 'Usuário' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
