# Controle de Acesso

Aplicativo mobile de controle de acesso feito com Expo (React Native + TypeScript). Permite autenticar usuários e gerenciar o cadastro deles, com os dados guardados localmente no dispositivo via AsyncStorage (chave `@users`).

Na primeira execução, são gravados 3 usuários de exemplo, todos com a senha `123456`:

| Nome          | Login       |
| ------------- | ----------- |
| Uedson Reis   | uedsonreis  |
| Fulano de Tal | fulanotal   |
| Heitor Reis   | heitorreis  |

## Como instalar

```bash
npm install
```

## Como rodar

```bash
npx expo start
```

Escaneie o QR code com o app Expo Go, ou pressione `a` (Android) / `i` (iOS) no terminal.

## Telas

1. **Login** — informa login e senha; valida contra os usuários salvos e exibe mensagem de erro se falhar.
2. **Usuários** — lista nome e login de cada usuário. O botão "Novo usuário" no cabeçalho abre o cadastro, tocar em um item abre a edição e "Sair" volta ao Login.
3. **Cadastro/atualização de usuário** — campos Nome, Login, Senha e Confirmar Senha; cria (sem id) ou atualiza (id recebido por parâmetro de rota) e volta para a lista.

## Estrutura

```
src/
  navigation/AppNavigator.tsx
  screens/{LoginScreen,UsuariosScreen,UsuarioFormScreen}.tsx
  storage/userStorage.ts
  types/user.ts
```
