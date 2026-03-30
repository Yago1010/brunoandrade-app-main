# Google Sign-In no Android (`DEVELOPER_ERROR`)

Esse erro **não se corrige só no código**: o Google Play Services valida o teu app contra o **Firebase / Google Cloud**.

## 1. SHA-1 (e SHA-256) do debug

Na raiz do projeto:

```bash
npm run android:sha
```

Ou manualmente (Windows / Mac, com JDK):

```bash
keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android
```

Copia **SHA1** e **SHA256**.

## 2. Firebase Console

1. [Firebase Console](https://console.firebase.google.com) → o teu projeto  
2. ⚙️ **Configurações do projeto** → separador **Os teus apps**  
3. App **Android** com package **`com.weesoft.protocolobrucewayne`** (ou cria-o)  
4. **Adicionar impressão digital** → cola o **SHA-1** (e o **SHA-256**)  
5. Guarda e espera **alguns minutos** (propagação)

## 3. Web Client ID

No `oauthService` usa-se o client ID do tipo **Aplicação Web** (não o client só Android).  
Em Firebase: **Configurações do projeto** → **Os teus apps** → **Credenciais** / Google Cloud Console → **APIs e serviços** → **Credenciais** → cliente OAuth **Web**.

Define no `.env` se precisares de outro:

```env
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=xxxxx.apps.googleusercontent.com
```

## 4. `google-services.json` (recomendado)

1. Firebase → configurações do projeto → **google-services.json** para o app Android  
2. Coloca o ficheiro em **`android/app/google-services.json`**  
3. Segue [React Native Firebase](https://rnfirebase.io/) ou a doc do Google para aplicar o plugin `com.google.gms.google-services` nos `build.gradle` se ainda não estiver.

## 5. Rebuild

Depois de alterar Firebase ou `google-services.json`:

```bash
npx expo run:android
```

---

# Deep link `expo-development-client` (Metro não abre o app)

O Expo usa URLs do tipo:

`com.weesoft.protocolobrucewayne://expo-development-client/?url=...`

O projeto inclui **`expo-dev-client`** e um **intent-filter** no `AndroidManifest` para o host `expo-development-client`.

Depois de `npm install`:

```bash
npx expo run:android
```

Instala de novo o APK no emulador/dispositivo e volta a correr `npx expo start` e **a** para Android.

Se ainda falhar, abre o app **manualmente** no emulador (ícone PBW) com o Metro a correr.
