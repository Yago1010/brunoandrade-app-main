#!/bin/bash

# 💾 Script para Atualizar Backup dos Arquivos Customizados iOS
# Execute após fazer mudanças nos arquivos Swift/Objective-C, splash screen ou ícone

echo "💾 Atualizando backup dos arquivos customizados..."
echo ""

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Diretório do script
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "${BLUE}📂 Projeto: $PROJECT_ROOT${NC}"
echo ""

# Verifica se a pasta ios existe
if [ ! -d "$PROJECT_ROOT/ios" ]; then
  echo "${YELLOW}⚠️  Pasta ios/ não encontrada. Nada para fazer backup.${NC}"
  exit 0
fi

# Limpa backup anterior
echo "${BLUE}🗑️  Limpando backup anterior...${NC}"
rm -rf "$SCRIPT_DIR/ios-custom-files/"*.swift "$SCRIPT_DIR/ios-custom-files/"*.m "$SCRIPT_DIR/ios-custom-files/"*.h "$SCRIPT_DIR/ios-custom-files/"*.storyboard "$SCRIPT_DIR/ios-custom-files/"*.plist "$SCRIPT_DIR/ios-custom-files/Images.xcassets"
echo ""

# Copia arquivos atualizados
echo "${BLUE}📝 Copiando arquivos customizados...${NC}"

# Módulos nativos
if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/AppManager.swift" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/AppManager.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} AppManager.swift"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/AppManager.m" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/AppManager.m" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} AppManager.m"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ScreenTimeManager.swift" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ScreenTimeManager.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} ScreenTimeManager.swift"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ScreenTimeManager.m" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ScreenTimeManager.m" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} ScreenTimeManager.m"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/AppPickerViewController.swift" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/AppPickerViewController.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} AppPickerViewController.swift"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/LiveActivities.swift" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/LiveActivities.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} LiveActivities.swift"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/LiveActivities.m" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/LiveActivities.m" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} LiveActivities.m"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/TimerActivityAttributes.swift" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/TimerActivityAttributes.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} TimerActivityAttributes.swift"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/BackgroundTimerUpdater.swift" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/BackgroundTimerUpdater.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} BackgroundTimerUpdater.swift"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/BackgroundTimerUpdater.m" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/BackgroundTimerUpdater.m" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} BackgroundTimerUpdater.m"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ProtocoloBruceWayne-Bridging-Header.h" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ProtocoloBruceWayne-Bridging-Header.h" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} ProtocoloBruceWayne-Bridging-Header.h"
fi

# Widget Extension arquivos
if [ -f "$PROJECT_ROOT/ios/TimerLiveActivity/TimerLiveActivityWidget.swift" ]; then
  cp "$PROJECT_ROOT/ios/TimerLiveActivity/TimerLiveActivityWidget.swift" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} TimerLiveActivityWidget.swift"
fi

if [ -f "$PROJECT_ROOT/ios/TimerLiveActivity/Info.plist" ]; then
  cp "$PROJECT_ROOT/ios/TimerLiveActivity/Info.plist" "$SCRIPT_DIR/ios-custom-files/TimerLiveActivity-Info.plist" && echo "${GREEN}✓${NC} TimerLiveActivity-Info.plist"
fi

if [ -f "$PROJECT_ROOT/ios/TimerLiveActivity/TimerActivityAttributes.swift" ]; then
  cp "$PROJECT_ROOT/ios/TimerLiveActivity/TimerActivityAttributes.swift" "$SCRIPT_DIR/ios-custom-files/TimerLiveActivity-TimerActivityAttributes.swift" && echo "${GREEN}✓${NC} TimerLiveActivity-TimerActivityAttributes.swift"
fi

# Configurações
if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne.xcodeproj/project.pbxproj" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne.xcodeproj/project.pbxproj" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} project.pbxproj"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/Info.plist" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/Info.plist" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} Info.plist"
fi

if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ProtocoloBruceWayne.entitlements" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/ProtocoloBruceWayne.entitlements" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} ProtocoloBruceWayne.entitlements"
fi

# NÃO fazer backup de Splash Screen e Assets do Ícone
# Esses assets são gerados automaticamente pelo Expo a partir do app.json
# Fazer backup deles causaria restauração de assets antigos

# GoogleService-Info.plist
if [ -f "$PROJECT_ROOT/ios/ProtocoloBruceWayne/GoogleService-Info.plist" ]; then
  cp "$PROJECT_ROOT/ios/ProtocoloBruceWayne/GoogleService-Info.plist" "$SCRIPT_DIR/ios-custom-files/" && echo "${GREEN}✓${NC} GoogleService-Info.plist"
fi

echo ""
echo "${GREEN}✅ Backup atualizado com sucesso!${NC}"
echo ""
echo "📦 Arquivos no backup:"
ls -lh "$SCRIPT_DIR/ios-custom-files/" | grep -v "^total" | grep -v "^d"
