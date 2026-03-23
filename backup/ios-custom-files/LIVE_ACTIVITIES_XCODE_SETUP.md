# 🚀 Setup Rápido - Live Activities no Xcode

Os arquivos Swift já foram criados! Agora você só precisa criar o Widget Extension no Xcode.

## ✅ Arquivos já criados

- ✅ `TimerActivityAttributes.swift` - Estrutura de dados
- ✅ `LiveActivities.swift` - Módulo React Native
- ✅ `LiveActivities.m` - Bridge Objective-C
- ✅ `Info.plist` - Atualizado com `NSSupportsLiveActivities`
- ✅ `ProtocoloBruceWayne.entitlements` - Atualizado com Live Activities capability
- ✅ `TimerLiveActivityWidget.swift` - Widget (aguardando Widget Extension)

## 📝 Passos no Xcode

### 1. Abrir o projeto
```bash
open ios/ProtocoloBruceWayne.xcworkspace
```

### 2. Criar Widget Extension

1. **File > New > Target**
2. Escolha **Widget Extension**
3. Nome: `TimerLiveActivity`
4. Language: **Swift**
5. ✅ Marque **Include Live Activity**
6. ❌ Desmarque "Include Configuration Intent" (não precisamos)

### 3. Mover arquivos para o Widget Extension

1. Arraste `TimerActivityAttributes.swift` para o target do Widget Extension
2. Arraste `TimerLiveActivityWidget.swift` para o target do Widget Extension
3. No File Inspector, certifique-se de que ambos estão marcados para o target `TimerLiveActivity`

### 4. Adicionar Live Activities Capability

1. Selecione o target principal do app (ProtocoloBruceWayne)
2. Vá em **Signing & Capabilities**
3. Clique em **+ Capability**
4. Adicione **Live Activities**

### 5. Compilar e testar

1. Selecione um dispositivo físico (Live Activities não funcionam no simulador)
2. Certifique-se de que o dispositivo é iOS 16.1+
3. Compile e execute

## ⚠️ Importante

- O Widget Extension deve estar no mesmo bundle do app principal
- Certifique-se de que `TimerActivityAttributes.swift` está acessível tanto no app principal quanto no Widget Extension (ou copie para ambos)
- Dynamic Island só funciona em iPhone 14 Pro ou superior
- Teste sempre em dispositivo físico

## ✅ Verificação

Após compilar, quando iniciar um timer:
- Deve aparecer na Lock Screen
- Deve aparecer no Dynamic Island (se iPhone 14 Pro+)
- Deve atualizar em tempo real
- Deve finalizar quando o timer terminar

