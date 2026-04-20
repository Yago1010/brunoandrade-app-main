# Protocolo Bruce Wayne (Froide)

Aplicativo mobile (React Native + Expo) para ajudar usuários a recuperar foco, reduzir distrações digitais e construir consistência diária por meio de um protocolo guiado e gamificado.

## 🎯 Qual problema o app resolve?

Muitas pessoas sabem que estão distraídas, procrastinando e com dificuldade para manter rotina, mas não conseguem transformar isso em ação prática no dia a dia.

O Protocolo Bruce Wayne resolve isso com 3 pilares:

- **Diagnóstico inicial guiado** para entender perfil, hábitos e bloqueios comportamentais
- **Execução diária estruturada** com tarefas temporizadas e rotina progressiva por “dias”
- **Ambiente de foco protegido** com bloqueio de apps durante sessões críticas (Screen Time / Device Activity)

Resultado esperado: menos dispersão, mais consistência e progresso mensurável em hábitos de foco.

---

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

🧠 Como o produto funciona (visão de negócio)
Usuário entra no app e passa por um onboarding com quiz (múltiplas etapas, diferentes tipos de input e validações)
O sistema gera uma jornada personalizada e libera acesso ao fluxo principal
No módulo autenticado, o usuário executa tarefas diárias com timer
Durante tarefas de foco, o app pode bloquear apps selecionados (com integração ao sistema)
Ao completar tarefas, o usuário acumula saldo/recompensas
Esse saldo é usado em uma loja interna (marketplace)
📱 Funcionalidades principais
🔐 Autenticação e acesso
Fluxo de autenticação com Firebase
Entrada com Apple/Google em fluxo de boas-vindas
Controle de acesso por estado do usuário (quiz concluído / premium)
📝 Quiz e onboarding inteligente
Jornada com várias etapas (inputs de texto, seleção única/múltipla, áudio, info screens, transições)
Persistência de progresso
Sincronização com backend
Gate de paywall no fluxo
⏱️ Sessões de foco e tarefas diárias
Timer por tarefa
Continuidade de sessão ativa
Notificações de acompanhamento e conclusão
Integração com Live Activities (quando disponível)
🚫 Bloqueio de aplicativos (foco real)
Tela para gestão de apps
Integração com serviços de Screen Time/Device Activity
Bloqueio e desbloqueio automático durante sessões de foco
🌅 Rotina diária e disciplina
Lógica de horário de despertar/alarme diário
Regras de progresso por dia do protocolo
Controle de tarefas concluídas e em andamento
🛍️ Recompensas e marketplace
Sistema de saldo no perfil do usuário
Lista de itens disponíveis e histórico de compras
Fluxo de compra com validação de saldo
🌍 Internacionalização
Suporte a PT/EN/ES via i18next
Interface e fluxos traduzidos por namespace
🛠️ Stack técnica
React Native + Expo 52
TypeScript
React Navigation
Styled Components
Zustand (estado local)
React Hook Form + Zod (formulários e validação)
Firebase (auth + dados)
MMKV + Keychain (persistência local/segura)
Expo Notifications
i18next
Superwall / Revenue-style paywall flow (assinatura/monetização)
Serviços nativos de Screen Time / bloqueio de apps
🏗️ Estrutura do projeto
src/
├── app/                    # Configuração global, navegação, i18n, providers
├── features/
│   ├── nonAuth/            # Welcome, auth inicial, quiz, paywall
│   └── auth/               # Home, timer, perfil, rewards, marketplace, manage apps
├── services/               # Firebase, timer, notificações, screen time, cache
├── shared/                 # Componentes reutilizáveis, hooks, i18n, storage
└── stores/                 # Estados globais (ex: auth)
🔧 Scripts disponíveis
# Desenvolvimento
npm run dev                 # Expo start
npm run dev:clean           # Expo start --clear
# Plataformas
npm run android             # Build/run Android device
npm run ios                 # Script iOS (custom run)
# Qualidade
npm run fix:code            # Correções de lint/format
npm run type-check          # Verificação TypeScript sem emit
Diferenciais do app
Arquitetura orientada a features
Fluxo de produto completo: diagnóstico → ação → recompensa
Forte integração com recursos nativos para foco real
Base preparada para escala (modularização + serviços separados)
Internacionalização nativa e experiência premium orientada a retenção
📌 Status atual
Projeto já possui:

Fluxo não autenticado e autenticado separados
Jornada de quiz e transição para app principal
Timer de tarefas com persistência de estado
Gestão de apps bloqueados
Marketplace de recompensas
Base de notificações e rotina diária
