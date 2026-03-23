# Froide - App de Questionário Psicológico

Um aplicativo React Native para questionários psicológicos com sistema de análise personalizada e suporte a múltiplos idiomas.

## 🎯 O que é?

App mobile que guia usuários através de questionários psicológicos detalhados, permitindo análise de padrões comportamentais e emocionais. Inclui sistema de autenticação, dashboard personalizado e internacionalização completa.

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Rodar no desenvolvimento
npm run dev

# Rodar no Android
npm run android

# Rodar no iOS
npm run ios
```

## 🛠️ Tecnologias Principais

- **React Native** + **Expo 52** - Framework mobile
- **TypeScript** - Tipagem forte obrigatória
- **Styled Components** - Estilos organizados
- **Zustand** - Gerenciamento de estado
- **React Hook Form + Zod** - Formulários e validação
- **i18next** - Internacionalização (PT, EN, ES)
- **MMKV** - Storage rápido
- **React Navigation** - Navegação entre telas

## 📱 Funcionalidades

### 🔐 **Autenticação**

- Login/cadastro com validação
- Recuperação de senha
- Dashboard personalizado

### 📝 **Questionário Psicológico**

- 20+ etapas de perguntas
- Diferentes tipos de input (texto, seleção, data)
- Validação em tempo real
- Progresso salvo automaticamente

### 🌍 **Internacionalização**

- Português, Inglês, Espanhol
- Mudança de idioma preserva respostas
- Traduções completas da interface

### 📊 **Análise**

- Processamento de respostas
- Padrões comportamentais
- Relatórios personalizados

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # Configurações globais
├── features/               # Funcionalidades principais
│   ├── nonAuth/           # Funcionalidades públicas
│   │   ├── welcome/       # Tela de boas-vindas
│   │   ├── auth/          # Login/cadastro
│   │   ├── quiz/          # Questionário principal
│   │   └── analysis/      # Análise de resultados
│   └── auth/              # Funcionalidades autenticadas
│       ├── dashboard/     # Dashboard do usuário
│       └── profile/       # Perfil do usuário
├── shared/                # Código compartilhado
│   ├── ui/               # Componentes UI
│   ├── storage/          # MMKV e Keychain
│   └── i18n/             # Internacionalização
└── stores/               # Estados Zustand
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev                 # Expo start
npm run dev-clean          # Limpar cache + start

# Plataformas
npm run android            # Rodar no Android
npm run ios                # Rodar no iOS

# Qualidade
npm run fix:code           # Prettier + ESLint
npm run type-check         # Verificar TypeScript
```

## 📋 Arquitetura

### **Organização por Features**

Cada feature é independente com sua própria estrutura:

- `screens/` - Telas da feature
- `components/` - Componentes específicos
- `hooks/` - Lógica de negócio
- `types/` - Interfaces TypeScript
- `styles/` - Styled Components

### **Separação de Responsabilidades**

- **TSX**: Apenas renderização
- **Hooks**: Lógica de negócio e estado
- **Styled Components**: Estilos externos
- **Types**: Interfaces em arquivos separados

### **Regras de Desenvolvimento**

Ver arquivo `RULES.md` para regras detalhadas de:

- Nomenclatura de arquivos
- Estrutura de código
- Padrões de tipagem
- Organização de componentes

## 🌟 Características Técnicas

- **Tipagem 100% TypeScript** - Zero uso de `any`
- **Performance otimizada** - Hooks granulares e memoization
- **Código limpo** - ESLint + Prettier automatizados
- **Arquitetura escalável** - Features independentes
- **Internacionalização robusta** - Sistema de chaves para traduções
- **Storage eficiente** - MMKV para dados rápidos + Keychain para segurança

---

**Desenvolvido com foco em experiência do usuário e qualidade de código**
