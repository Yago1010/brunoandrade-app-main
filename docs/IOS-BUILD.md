# Build e execução no iOS (Apple)

Este app usa **módulos nativos** (MMKV, voz, compras, etc.), então precisa de **projeto nativo** (`pasta ios/`) ou build na nuvem com **EAS**.

> **Windows:** não dá para compilar iOS localmente (falta Xcode). Use um **Mac** ou **EAS Build** na nuvem.

---

## 1) No Mac — rodar no simulador ou no iPhone

### Primeira vez (gerar `ios/`)

```bash
npm install
npx expo prebuild --platform ios
```

Ou, limpando a pasta nativa antes:

```bash
npm run prebuild:ios:clean
```

### Instalar pods

```bash
cd ios && pod install && cd ..
```

### Subir o app

- **Simulador** (padrão):

```bash
npm run ios
```

ou:

```bash
npx expo run:ios
```

- **Aparelho físico** (cabo/USB ou rede):

```bash
npm run ios:device
```

O Metro pode ser iniciado antes com `npm run dev` em outro terminal, se quiser.

---

## 2) Em qualquer OS — build na nuvem (EAS)

1. Conta Expo + [EAS](https://docs.expo.dev/build/introduction/) configurada (`eas login`).
2. Credenciais Apple (Developer) ligadas ao projeto.

**Produção / TestFlight / App Store:**

```bash
npm run build:ios
```

**Build interno (preview):**

```bash
npm run build:ios:preview
```

**Cliente de desenvolvimento (dev client):**

```bash
npm run build:ios:dev
```

---

## 3) O que foi configurado no projeto

- `app.json` → `ios.bundleIdentifier`, permissões de câmera, fotos, notificações, **microfone** e **reconhecimento de voz**.
- Plugin **`@react-native-voice/voice`** no `app.json` (Info.plist + Android `RECORD_AUDIO` no prebuild).
- `react-native-permissions` com **Microphone** no iOS.

---

## 4) Avisos

- A pasta `ios/` costuma estar no `.gitignore`; cada máquina (ou o EAS) roda `prebuild` quando necessário.
- Entitlements como **Family Controls** exigem capacidade aprovada pela Apple; se o build de assinatura falhar, revise em [Apple Developer](https://developer.apple.com) se o App ID tem exatamente as capabilities que o app declara.
