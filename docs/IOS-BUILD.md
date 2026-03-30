# Build e execução no iOS (Apple)

Este app usa **módulos nativos** (MMKV, voz, compras, etc.), então precisa de **projeto nativo** (`pasta ios/`) ou build na nuvem com **EAS**.

---

## 0) Windows — como fazer iOS funcionar (obrigatório: nuvem)

No **Windows**, o Expo **não cria** a pasta `ios/` e **`expo run:ios` não existe**. Isso é limitação da Apple (só Xcode no macOS).

Fluxo que funciona no seu PC:

1. Instalar dependências (inclui `eas-cli`):

   ```powershell
   npm install
   ```

2. Entrar na conta Expo:

   ```powershell
   npm run eas:login
   ```

3. Build iOS nos servidores da Expo (recomendado para testar primeiro):

   ```powershell
   npm run build:ios:preview
   ```

4. No site do EAS, baixe o **.ipa** e instale no iPhone (registro do dispositivo / perfil interno conforme o fluxo do Expo).

**Produção / TestFlight:**

```powershell
npm run build:ios
```

> No PowerShell, use `;` em vez de `&&` (ex.: `cd ios; pod install`). O `pod install` só faz sentido **no Mac**, depois do prebuild iOS.

---

## 1) No Mac — rodar no simulador ou no iPhone

### Primeira vez (gerar `ios/`)

```bash
npm install
npm run prebuild:ios
```

Ou, limpando a pasta nativa antes:

```bash
npm run prebuild:ios:clean
```

### Instalar pods

**Bash / Mac / Linux:**

```bash
cd ios && pod install && cd ..
```

**PowerShell (só Mac, se estiver usando PowerShell):**

```powershell
cd ios; pod install; cd ..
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

(O projeto usa `npx eas-cli` via `npm`; não precisa instalar `eas` global.)

---

## 3) O que foi configurado no projeto

- `app.json` → `ios.bundleIdentifier`, permissões de câmera, fotos, notificações, **microfone** e **reconhecimento de voz**.
- Plugin **`@react-native-voice/voice`** no `app.json` (Info.plist + Android `RECORD_AUDIO` no prebuild).
- `react-native-permissions` com **Microphone** no iOS.

---

## 4) Avisos

- A pasta `ios/` costuma estar no `.gitignore`; cada máquina (ou o EAS) roda `prebuild` quando necessário.
- Entitlements como **Family Controls** exigem capacidade aprovada pela Apple; se o build de assinatura falhar, revise em [Apple Developer](https://developer.apple.com) se o App ID tem exatamente as capabilities que o app declara.
