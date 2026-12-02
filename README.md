# Controle de Acesso

- **Disciplina:** Aplicações para Dispositivos Móveis — Faculdade Impacta
- **Professor:** Prof. Dr. Uedson Reis
- **Data de entrega:** 03/12/2026
- **Opção escolhida:** Opção 2 — App de controle de acesso com 3 telas (login, listagem, cadastro/atualização de usuário), usando armazenamento local com AsyncStorage

## Integrantes

- Thabata Leite
- Rebeca Assis
- Juan Almeida

## Sobre o projeto

Aplicativo mobile de controle de acesso feito com Expo (React Native + TypeScript). Permite autenticar usuários e gerenciar o cadastro deles, com os dados guardados localmente no dispositivo via AsyncStorage (chave `@users`).

Na primeira execução, são gravados 3 usuários de exemplo, todos com a senha `123456`:

| Nome          | Login       |
| ------------- | ----------- |
| Uedson Reis   | uedsonreis  |
| Fulano de Tal | fulanotal   |
| Heitor Reis   | heitorreis  |

## Pré-requisitos

- [Node.js](https://nodejs.org) (versão LTS) e npm
- [Git](https://git-scm.com)
- Um celular (Android ou iPhone) com o app **Expo Go**:
  - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
  - iPhone: [App Store](https://apps.apple.com/app/expo-go/id982107779)
- Para o iPhone, não é preciso Mac, cabo nem emulador.

## Como instalar

```bash
git clone https://github.com/JuanAlmeida-Dev/controle-acesso-app.git
cd controle-acesso-app
npm install
```

> O repositório é privado: é preciso ter sido adicionado como colaborador para clonar.

## Como rodar

```bash
npx expo start
```

Depois abra o app no celular:

- **Android:** abra o Expo Go e use "Scan QR code".
- **iPhone:** abra a câmera nativa, aponte para o QR code e toque na notificação para abrir no Expo Go.

O celular e o computador precisam estar **na mesma rede Wi-Fi**.

### Se o QR code não funcionar (túnel)

É comum acontecer quando o computador usa o **WSL2**, uma rede com isolamento (Wi-Fi da faculdade, por exemplo) ou VPN. Nesses casos, use o modo túnel, que funciona por internet e independe da rede:

1. Crie uma conta gratuita em [expo.dev/signup](https://expo.dev/signup). Se entrou com Google ou Apple, defina também uma senha no site, porque o login do terminal usa usuário e senha.
2. No terminal, faça o login (uma única vez):
   ```bash
   npx expo login
   ```
3. Inicie o app em modo túnel:
   ```bash
   npx expo start --tunnel
   ```
   Se perguntar sobre instalar o `@expo/ngrok`, responda `Y`.
4. Leia o novo QR code como descrito acima.

Dicas:

- Se o QR code aparecer cortado, aumente a janela do terminal ou diminua a fonte.
- Também é possível abrir manualmente: no Expo Go, escolha "Enter URL manually" e informe o endereço `exp://...` exibido no terminal.
- O túnel é um pouco mais lento para carregar, mas costuma funcionar mesmo quando a rede local falha.
- Se o Expo Go reclamar de versão incompatível, atualize o app Expo Go na loja.

### Outras formas de rodar

- **Emulador Android:** com o Android Studio instalado, pressione `a` no terminal.
- **Simulador iOS:** só em Mac com Xcode, pressione `i` no terminal.
- **Navegador (visualização aproximada):**
  ```bash
  npx expo install react-dom react-native-web @expo/metro-runtime
  npx expo start --web
  ```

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
