# 💾 Backup do Projeto Protocolo Bruce Wayne

Esta pasta contém backups críticos dos arquivos customizados do iOS que não são gerenciados pelo Expo.

## 📁 Estrutura

```
backup/
├── ios-custom-files/          # Arquivos Swift/Objective-C customizados
│   ├── AppManager.swift
│   ├── AppManager.m
│   ├── ScreenTimeManager.swift
│   ├── ScreenTimeManager.m
│   ├── AppPickerViewController.swift
│   ├── ProtocoloBruceWayne-Bridging-Header.h
│   ├── project.pbxproj
│   ├── Info.plist
│   ├── SplashScreen.storyboard
│   ├── Images.xcassets/       # Assets da splash screen e ícone
│   ├── GoogleService-Info.plist
│   └── README.md
├── restore-ios-custom-files.sh  # Script de restauração automática
├── update-backup.sh             # Script para atualizar backup
└── README.md                    # Este arquivo
```

## 🚀 Scripts Disponíveis

### 1. **Atualizar Backup** (Após fazer mudanças)

```bash
./backup/update-backup.sh
```

**Quando usar:**
- Após modificar qualquer arquivo Swift ou Objective-C
- Após alterar `Info.plist`
- Após adicionar novos arquivos ao projeto Xcode
- Após atualizar a splash screen ou ícone do app
- Após modificar `SplashScreen.storyboard` ou assets relacionados

### 2. **Restaurar Arquivos** (Após `expo prebuild --clean`)

```bash
./backup/restore-ios-custom-files.sh
```

**Quando usar:**
- Após rodar `npx expo prebuild --clean`
- Após deletar a pasta `ios/`
- Quando o app não compila por falta de módulos nativos

## 🔄 Fluxo de Trabalho

### Cenário 1: Você modificou um arquivo Swift

```bash
# 1. Faça suas mudanças nos arquivos
vim ios/ProtocoloBruceWayne/ScreenTimeManager.swift

# 2. Atualize o backup
./backup/update-backup.sh

# 3. Teste a compilação
npx expo run:ios
```

### Cenário 2: Você precisa limpar o projeto

```bash
# 1. Limpa e reconstrói
npx expo prebuild --clean

# 2. Restaura arquivos customizados
./backup/restore-ios-custom-files.sh

# 3. Compila
npx expo run:ios
```

### Cenário 3: Atualização do ícone ou splash screen

```bash
# 1. Substitua assets/favicone.png ou atualize a splash screen

# 2. Limpe e reconstrua
npx expo prebuild --clean

# 3. Restaure arquivos
./backup/restore-ios-custom-files.sh

# 4. Compile e instale
npx expo run:ios --device [DEVICE_ID]

# 5. Se o ícone/splash não atualizar, desinstale o app do dispositivo e reinstale
```

## ⚠️ IMPORTANTE

### **NUNCA delete esta pasta!**

Ela contém os únicos backups dos seus módulos nativos customizados:
- **AppManager**: Detecção de apps instalados
- **ScreenTimeManager**: Bloqueio de apps via Screen Time API
- **AppPickerViewController**: Interface nativa para seleção de apps
- **SplashScreen.storyboard**: Configuração da splash screen nativa
- **Images.xcassets**: Assets da splash screen e ícone do app

### **Sempre atualize o backup após mudanças**

```bash
# Após qualquer mudança em arquivos Swift/Objective-C
./backup/update-backup.sh
```

## 🆘 Troubleshooting

### Problema: "Module not found" ou "ScreenTimeManager is not a function"

**Solução:**
```bash
./backup/restore-ios-custom-files.sh
```

### Problema: Build falha com erro do Xcode

**Solução:**
```bash
# 1. Limpe cache do Xcode
rm -rf ~/Library/Developer/Xcode/DerivedData/ProtocoloBruceWayne-*

# 2. Restaure arquivos
./backup/restore-ios-custom-files.sh

# 3. Clean build
cd ios && xcodebuild clean -workspace ProtocoloBruceWayne.xcworkspace -scheme ProtocoloBruceWayne

# 4. Compile novamente
npx expo run:ios
```

### Problema: Ícone ou splash screen antigo ainda aparece no iPhone

**Solução:**
```bash
# 1. Desinstale o app do iPhone manualmente

# 2. Limpe cache do Xcode
rm -rf ~/Library/Developer/Xcode/DerivedData/ProtocoloBruceWayne-*

# 3. Reconstrua com novo ícone/splash
npx expo prebuild --clean
./backup/restore-ios-custom-files.sh

# 4. Reinstale
npx expo run:ios --device [DEVICE_ID]

# 5. Se ainda não atualizar, reinicie o iPhone
```

## 📝 Checklist de Manutenção

### Antes de commitar mudanças:
- [ ] Testou compilação iOS (`npx expo run:ios`)
- [ ] Atualizou backup (`./backup/update-backup.sh`)
- [ ] Verificou se todos arquivos estão no backup
- [ ] Testou restauração em outra branch (opcional)

### Quando adicionar novo módulo nativo:
- [ ] Criou arquivos `.swift` e `.m`
- [ ] Adicionou ao `project.pbxproj` (via Xcode ou manualmente)
- [ ] Atualizou `ProtocoloBruceWayne-Bridging-Header.h` se necessário
- [ ] Atualizou backup (`./backup/update-backup.sh`)
- [ ] Documentou no README

## 📚 Documentação Adicional

- **iOS Custom Modules**: `ios-custom-files/README.md`
- **Screen Time API**: Ver código em `ScreenTimeManager.swift`
- **App Detection**: Ver código em `AppManager.swift`

## 🔗 Links Úteis

- [Expo Prebuild Docs](https://docs.expo.dev/workflow/prebuild/)
- [React Native iOS Native Modules](https://reactnative.dev/docs/native-modules-ios)
- [Apple Screen Time API](https://developer.apple.com/documentation/familycontrols)
- [Xcode Project File Format](https://developer.apple.com/library/archive/featuredarticles/XcodeConcepts/Concept-Projects.html)

