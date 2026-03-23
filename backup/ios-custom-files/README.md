# 📦 Backup de Arquivos Customizados iOS

Este diretório contém todos os arquivos customizados do projeto iOS que precisam ser restaurados após `npx expo prebuild --clean`.

## 📋 Arquivos

### **Módulos Nativos Swift/Objective-C**

1. **`AppManager.swift`** - Módulo para detectar apps instalados no dispositivo
   - Usa URL schemes para verificar apps instalados
   - Filtra apps do sistema
   - Retorna lista de apps com nome, bundle ID e ícone

2. **`AppManager.m`** - Bridge Objective-C para `AppManager.swift`
   - Expõe método `getInstalledApps()` para React Native

3. **`ScreenTimeManager.swift`** - Módulo Screen Time API da Apple
   - Autorização Screen Time
   - Bloqueio/desbloqueio de apps
   - Integração com FamilyActivityPicker
   - Métodos de sessão de foco

4. **`ScreenTimeManager.m`** - Bridge Objective-C para `ScreenTimeManager.swift`
   - Expõe todos os métodos do Screen Time para React Native
   - Inclui: `blockAppsForFocusSession`, `unblockAppsAfterFocusSession`, `showAppPicker`, etc

5. **`AppPickerViewController.swift`** - View Controller para FamilyActivityPicker
   - Interface SwiftUI para seleção nativa de apps
   - Integra `FamilyActivityPicker` da Apple
   - Retorna seleção do usuário

6. **`LiveActivities.swift`** - Módulo React Native para Live Activities
   - Gerencia Live Activities dos timers de tarefas
   - Métodos: `startActivity`, `updateActivity`, `endActivity`, `endAllActivities`
   - Suporta Dynamic Island e Lock Screen
   - Requer iOS 16.1+

7. **`LiveActivities.m`** - Bridge Objective-C para `LiveActivities.swift`
   - Expõe métodos de Live Activities para React Native
   - Permite iniciar, atualizar e finalizar atividades

8. **`TimerActivityAttributes.swift`** - Estrutura de dados para Live Activities
   - Define `TimerActivityAttributes` e `ContentState`
   - Usado pelo Widget Extension e pelo módulo principal
   - Contém: `protocolId`, `totalTime`, `remainingTime`, `protocolTitle`

9. **`TimerLiveActivityWidget.swift`** - Widget UI para Live Activity
   - Interface SwiftUI para Lock Screen e Dynamic Island
   - Mostra timer, progresso e título da tarefa
   - **NOTA**: Este arquivo deve ser movido para o Widget Extension quando criado no Xcode

### **Configurações**

10. **`ProtocoloBruceWayne-Bridging-Header.h`** - Bridging header Swift/Objective-C
    - Necessário para Swift interoperar com Objective-C
    - Importa headers do React Native

11. **`Info.plist`** - Configurações do app iOS
    - Background Modes (audio, fetch, processing) para timer em background
    - Permissões (microfone, câmera, notificações)
    - `NSSupportsLiveActivities` habilitado
    - Bundle ID e configurações

12. **`ProtocoloBruceWayne.entitlements`** - Capabilities do app
    - Live Activities capability (`com.apple.developer.usernotifications.live-activities`)
    - Family Controls
    - Apple Sign In

13. **`project.pbxproj`** - Configuração do projeto Xcode
    - Referências aos arquivos Swift customizados
    - Build settings
    - Target configurations

14. **`LIVE_ACTIVITIES_XCODE_SETUP.md`** - Guia de setup do Widget Extension
    - Instruções passo a passo para criar o Widget Extension no Xcode
    - Como mover arquivos e configurar targets

## 🔄 Como Restaurar

Se você rodar `npx expo prebuild --clean`, os arquivos customizados serão deletados. Para restaurá-los:

```bash
# 1. Restaurar arquivos Swift/Objective-C
cp backup/ios-custom-files/AppManager.swift ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/AppManager.m ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/ScreenTimeManager.swift ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/ScreenTimeManager.m ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/AppPickerViewController.swift ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/LiveActivities.swift ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/LiveActivities.m ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/TimerActivityAttributes.swift ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/TimerLiveActivityWidget.swift ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/ProtocoloBruceWayne-Bridging-Header.h ios/ProtocoloBruceWayne/

# 2. Restaurar configurações
cp backup/ios-custom-files/project.pbxproj ios/ProtocoloBruceWayne.xcodeproj/
cp backup/ios-custom-files/Info.plist ios/ProtocoloBruceWayne/
cp backup/ios-custom-files/ProtocoloBruceWayne.entitlements ios/ProtocoloBruceWayne/

# 3. Reinstalar pods
cd ios && pod install
```

**⚠️ IMPORTANTE - Live Activities:**
Após restaurar, você ainda precisa criar o Widget Extension no Xcode:
1. Abra `ios/ProtocoloBruceWayne.xcworkspace`
2. File > New > Target > Widget Extension (nome: `TimerLiveActivity`)
3. Marque "Include Live Activity"
4. Mova `TimerActivityAttributes.swift` e `TimerLiveActivityWidget.swift` para o Widget Extension target
5. Veja `LIVE_ACTIVITIES_XCODE_SETUP.md` para instruções detalhadas

## ⚠️ Importante

- **NUNCA** delete esta pasta sem fazer backup dos arquivos atualizados
- Após qualquer mudança nos arquivos Swift, atualize o backup:
  ```bash
  cp ios/ProtocoloBruceWayne/*.swift backup/ios-custom-files/
  cp ios/ProtocoloBruceWayne/*.m backup/ios-custom-files/
  cp ios/ProtocoloBruceWayne/*.h backup/ios-custom-files/
  cp ios/ProtocoloBruceWayne.xcodeproj/project.pbxproj backup/ios-custom-files/
  cp ios/ProtocoloBruceWayne/Info.plist backup/ios-custom-files/
  cp ios/ProtocoloBruceWayne/ProtocoloBruceWayne.entitlements backup/ios-custom-files/
  ```

## 📝 Notas

- O `project.pbxproj` contém IDs únicos para cada arquivo
- Se adicionar novos arquivos Swift, você precisa:
  1. Adicionar ao projeto no Xcode OU
  2. Editar manualmente o `project.pbxproj` seguindo o padrão dos outros arquivos

## 🆘 Troubleshooting

**Erro: "Module not found" ou "Function is undefined"**
- Verifique se todos os arquivos `.m` e `.swift` foram restaurados
- Confirme que o `project.pbxproj` foi restaurado corretamente
- Rode `cd ios && pod install` após restaurar

**Erro de compilação no Swift**
- Verifique se o `ProtocoloBruceWayne-Bridging-Header.h` está correto
- Confirme que o `project.pbxproj` tem a referência ao bridging header

**App não bloqueia nada**
- Verifique se `ScreenTimeManager.swift` foi restaurado
- Confirme que `AppPickerViewController.swift` existe
- No iPhone, vá em Ajustes → Screen Time e verifique permissões

**Live Activities não funcionam**
- Verifique se o Widget Extension foi criado no Xcode
- Confirme que `TimerActivityAttributes.swift` está no Widget Extension target
- Verifique se `NSSupportsLiveActivities` está no `Info.plist`
- Confirme que a capability `com.apple.developer.usernotifications.live-activities` está no `entitlements`
- Teste em dispositivo físico (iOS 16.1+), não funciona no simulador
- Veja `LIVE_ACTIVITIES_XCODE_SETUP.md` para instruções completas

