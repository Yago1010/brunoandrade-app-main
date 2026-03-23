#!/bin/bash

# 🔄 Script de Restauração de Arquivos Customizados iOS
# Execute após rodar: npx expo prebuild --clean

echo "🔄 Restaurando arquivos customizados do iOS..."
echo ""

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Diretório do script
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "${BLUE}📂 Projeto: $PROJECT_ROOT${NC}"
echo ""

# Verifica se a pasta ios existe
if [ ! -d "$PROJECT_ROOT/ios" ]; then
  echo "${RED}❌ Pasta ios/ não encontrada. Execute 'npx expo prebuild' primeiro.${NC}"
  exit 1
fi

# 1. Restaurar arquivos Swift/Objective-C
echo "${BLUE}📝 Restaurando módulos nativos...${NC}"
if [ -f "$SCRIPT_DIR/ios-custom-files/AppManager.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/AppManager.swift" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} AppManager.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/AppManager.m" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/AppManager.m" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} AppManager.m"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/ScreenTimeManager.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/ScreenTimeManager.swift" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} ScreenTimeManager.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/ScreenTimeManager.m" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/ScreenTimeManager.m" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} ScreenTimeManager.m"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/AppPickerViewController.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/AppPickerViewController.swift" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} AppPickerViewController.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/LiveActivities.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/LiveActivities.swift" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} LiveActivities.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/LiveActivities.m" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/LiveActivities.m" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} LiveActivities.m"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/TimerActivityAttributes.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/TimerActivityAttributes.swift" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} TimerActivityAttributes.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/BackgroundTimerUpdater.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/BackgroundTimerUpdater.swift" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} BackgroundTimerUpdater.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/BackgroundTimerUpdater.m" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/BackgroundTimerUpdater.m" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} BackgroundTimerUpdater.m"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/ProtocoloBruceWayne-Bridging-Header.h" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/ProtocoloBruceWayne-Bridging-Header.h" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} ProtocoloBruceWayne-Bridging-Header.h"
fi

# Widget Extension arquivos
echo ""
echo "${BLUE}📱 Restaurando Widget Extension...${NC}"
mkdir -p "$PROJECT_ROOT/ios/TimerLiveActivity"

if [ -f "$SCRIPT_DIR/ios-custom-files/TimerLiveActivityWidget.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/TimerLiveActivityWidget.swift" "$PROJECT_ROOT/ios/TimerLiveActivity/" && echo "${GREEN}✓${NC} TimerLiveActivityWidget.swift"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/TimerLiveActivity-Info.plist" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/TimerLiveActivity-Info.plist" "$PROJECT_ROOT/ios/TimerLiveActivity/Info.plist" && echo "${GREEN}✓${NC} TimerLiveActivity-Info.plist"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/TimerLiveActivity-TimerActivityAttributes.swift" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/TimerLiveActivity-TimerActivityAttributes.swift" "$PROJECT_ROOT/ios/TimerLiveActivity/TimerActivityAttributes.swift" && echo "${GREEN}✓${NC} TimerLiveActivity-TimerActivityAttributes.swift"
fi
echo ""

# 2. Restaurar configurações
echo "${BLUE}⚙️  Restaurando configurações...${NC}"
if [ -f "$SCRIPT_DIR/ios-custom-files/project.pbxproj" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/project.pbxproj" "$PROJECT_ROOT/ios/ProtocoloBruceWayne.xcodeproj/" && echo "${GREEN}✓${NC} project.pbxproj"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/Info.plist" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/Info.plist" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} Info.plist"
fi

if [ -f "$SCRIPT_DIR/ios-custom-files/ProtocoloBruceWayne.entitlements" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/ProtocoloBruceWayne.entitlements" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} ProtocoloBruceWayne.entitlements"
fi
echo ""

# 3. NÃO restaurar Splash Screen e Assets do Ícone
# Esses assets são gerados automaticamente pelo Expo a partir do app.json
# Restaurá-los sobrescreveria os assets atualizados
echo "${BLUE}ℹ️  Splash screen e ícone são gerados automaticamente pelo Expo${NC}"
echo ""

# 4. Restaurar GoogleService-Info.plist (se existir)
if [ -f "$SCRIPT_DIR/ios-custom-files/GoogleService-Info.plist" ]; then
  cp "$SCRIPT_DIR/ios-custom-files/GoogleService-Info.plist" "$PROJECT_ROOT/ios/ProtocoloBruceWayne/" && echo "${GREEN}✓${NC} GoogleService-Info.plist"
fi
echo ""

# 5. Reinstalar pods
echo "${BLUE}📦 Reinstalando CocoaPods...${NC}"
cd "$PROJECT_ROOT/ios" && pod install
echo ""

if [ $? -eq 0 ]; then
  echo "${GREEN}✅ Arquivos restaurados com sucesso!${NC}"
  echo ""
  echo "🚀 Próximos passos:"
  echo ""
  echo "1. Se você usa Live Activities, configure o Widget Extension:"
  echo "   - Abra: open ios/ProtocoloBruceWayne.xcworkspace"
  echo "   - File > New > Target > Widget Extension (nome: TimerLiveActivity)"
  echo "   - Marque 'Include Live Activity'"
  echo "   - Mova TimerActivityAttributes.swift e TimerLiveActivityWidget.swift para o Widget Extension target"
  echo "   - Veja backup/ios-custom-files/LIVE_ACTIVITIES_XCODE_SETUP.md para detalhes"
  echo ""
  echo "2. Compile o app:"
  echo "   npx expo run:ios --device [DEVICE_ID]"
  echo ""
  echo "💡 Dica: Se você atualizou o ícone ou splash screen, pode ser necessário:"
  echo "   1. Desinstalar o app do dispositivo"
  echo "   2. Limpar o cache do Xcode: rm -rf ~/Library/Developer/Xcode/DerivedData/ProtocoloBruceWayne-*"
  echo "   3. Recompilar o app"
else
  echo "${RED}❌ Erro ao instalar pods. Verifique os logs acima.${NC}"
  exit 1
fi
