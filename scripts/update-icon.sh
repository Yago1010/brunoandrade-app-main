#!/bin/bash

# Script para atualizar o ícone do app iOS sem apagar a pasta ios/
# Este script limpa o cache e regenera apenas os assets do ícone

set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "🔄 Atualizando ícone do app..."

# 1. Limpar cache do Xcode
echo "🧹 Limpando cache do Xcode..."
rm -rf ~/Library/Developer/Xcode/DerivedData/ProtocoloBruceWayne-* 2>/dev/null || true
echo "✅ Cache do Xcode limpo"

# 2. Limpar cache do Expo
echo "🧹 Limpando cache do Expo..."
rm -rf .expo 2>/dev/null || true
rm -rf node_modules/.cache 2>/dev/null || true
echo "✅ Cache do Expo limpo"

# 3. Verificar se o ícone existe
if [ ! -f "assets/icone.png" ]; then
  echo "❌ Erro: assets/icone.png não encontrado!"
  exit 1
fi

echo "✅ Ícone encontrado: assets/icone.png"

# 4. Regenerar assets do iOS usando expo prebuild (sem --clean para não apagar arquivos customizados)
echo "🔨 Regenerando assets do iOS..."
npx expo prebuild --platform ios --no-install

# 5. Reinstalar pods
echo "📦 Reinstalando CocoaPods..."
cd ios && pod install && cd ..

echo ""
echo "✅ Ícone atualizado com sucesso!"
echo ""
echo "📱 Próximos passos:"
echo "   1. Desinstale o app do dispositivo (se já estiver instalado)"
echo "   2. Execute: npx expo run:ios --device"
echo "   3. Se ainda não atualizar, reinicie o dispositivo"

