# Firestore Database Structure

## Collections Overview

### 1. `leads` Collection
Armazena dados temporários dos usuários durante o quiz, antes da criação da conta.

**Document ID**: `appId` (gerado automaticamente no início do quiz)

**Structure**:
```typescript
{
  appId: string;                    // ID único do dispositivo
  email?: string;                   // Email capturado no quiz
  name?: string;                    // Nome capturado no quiz
  age?: number;                     // Idade (convertido de string para number)
  quizResponses: {                  // Respostas do quiz
    [stepId: string]: string | string[] | number;  // ID do step como chave, resposta como valor
  };
  createdAt: Timestamp;             // Data de criação
  updatedAt: Timestamp;             // Última atualização
  quizCompletedAt?: Timestamp;      // Data de conclusão do quiz
  convertedToUser: boolean;         // Se foi convertido em usuário
  userId?: string;                  // ID do usuário após conversão
}
```

**Quiz Steps Structure** (26 steps total):
Os `quizResponses` são salvos usando o `stepId` como chave. Segue a lista completa de steps:

1. `name` - string (nome do usuário)
2. `situation` - info step (não salva resposta)
3. `gender` - string (ex: "male", "female", "other")
4. `lifeDescription` - string (ex: "fullySatisfied", "goodAndImproving", etc)
5. `mainReason` - string (ex: "lackMotivation", "improveCareer", etc)
6. `challengeSelect` - string (ex: "easy", "medium", "hard")
7. `challengeCommitment` - info step (não salva resposta)
8. `age` - string (idade como string, convertida para number no lead)
9. `notification` - info step (não salva resposta)
10. `transformation` - info step (não salva resposta)
11. `wallpaperSelect` - string (índice do wallpaper selecionado)
12. `lastTimeProtagonist` - string (ex: "onlyToday", "fewWeeksAgo", etc)
13. `dailyMotivation` - string (ex: "earnMoney", "supportFamily", etc)
14. `harmfulHabits` - string (ex: "smoking", "masturbation", "noneOfTheAbove", etc)
15. `testimonial` - info step (não salva resposta)
16. `goals` - string[] (array de metas selecionadas, ex: ["buyCar", "getInShape", "buildCareer"])
17. `weeklyDistractionHours` - string (número de horas como string, ex: "0" a "168")
18. `screenTimePermissionImage` - info step (não salva resposta)
19. `scientificResearch` - info step (não salva resposta)
20. `notificationPermission` - info step (não salva resposta)
21. `analysis` - info step (não salva resposta)
22. `currentEvaluation` - info step (não salva resposta)
23. `potentialResults` - info step (não salva resposta)
24. `challengeAcceptance` - info step (não salva resposta)
25. `prePaywall1` - info step (não salva resposta)
26. `prePaywall2` - info step (não salva resposta)

**Important Notes**:
- Apenas steps com `dataKey` válido e resposta não vazia são salvos em `quizResponses`
- O campo `challengeDuration` é derivado do `challengeSelect` e salvo separadamente no `updateLeadInfo` quando disponível
- Steps do tipo `info`, `transition`, `testimonial` não salvam respostas (apenas exibem conteúdo)
- O campo `gender` pode ser editado pelo usuário no perfil, e quando alterado, é salvo tanto no `users` quanto no `leads` relacionado

**Example**:
```json
{
  "appId": "ABC123DEF456",
  "email": "user@example.com",
  "name": "João Silva",
  "age": 25,
  "quizResponses": {
    "name": "João Silva",
    "gender": "male",
    "lifeDescription": "goodAndImproving",
    "mainReason": "improveCareer",
    "challengeSelect": "medium",
    "age": "25",
    "wallpaperSelect": "2",
    "lastTimeProtagonist": "fewMonthsAgo",
    "dailyMotivation": "achieveGoals",
    "harmfulHabits": "masturbation",
    "goals": ["buyCar", "getInShape", "buildCareer"],
    "weeklyDistractionHours": "42"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:35:00Z",
  "quizCompletedAt": "2024-01-15T10:35:00Z",
  "convertedToUser": false
}
```

---

### 2. `users` Collection
Armazena dados completos dos usuários autenticados.

**Document ID**: `uid` (Firebase Auth UID)

**Structure**:
```typescript
{
  uid: string;                      // Firebase Auth UID
  email: string;                    // Email do usuário
  displayName?: string;             // Nome de exibição
  photoURL?: string;                // URL da foto de perfil
  createdAt: Timestamp;             // Data de criação da conta
  updatedAt: Timestamp;             // Última atualização
  
  // Premium/Subscription
  isPremium: boolean;               // Status de assinante premium
  subscriptionStatus?: string;      // "active", "expired", "trial", "cancelled"
  subscriptionStartedAt?: Timestamp;
  subscriptionExpiresAt?: Timestamp;
  
  // Quiz Data (migrado do lead)
  appId?: string;                   // AppId original do lead
  quizCompleted: boolean;           // Se completou o quiz
  quizData?: {                      // Dados do quiz
    responses: Record<string, any>; // Mesma estrutura de quizResponses do lead
    completedAt: Timestamp;         // Data de conclusão do quiz
  };
  
  // Focus Statistics
  totalFocusTime: number;           // Total em minutos
  focusSessionsCount: number;       // Número de sessões
  longestStreak: number;            // Maior sequência de dias
  currentStreak: number;            // Sequência atual de dias
  lastFocusDate?: Timestamp;        // Última vez que focou
  
  // Settings
  settings?: {
    language: string;               // "en", "pt", "es"
    notifications: boolean;
    theme?: string;
    dailyAlarmEnabled?: boolean;    // Se o alarme diário está habilitado
    dailyAlarmNotificationId?: string; // ID(s) das notificações agendadas (JSON array)
    lastAlarmScheduleDate?: string; // Última data em que o alarme foi agendado (formato "YYYY-MM-DD")
  };
  
  // Balance/Points
  balance?: number;                // User's balance/points for marketplace purchases
  
  // Alarm Time
  alarmTime?: string;              // Format: "HH:MM" (e.g., "06:30")
  
  // Gender
  gender?: string;                 // "male", "female", or "other" - Can be edited by user, saved in both user and lead
}
```

**Settings Fields Details**:
- `dailyAlarmEnabled`: Indica se o alarme diário está habilitado para o usuário
- `dailyAlarmNotificationId`: String JSON contendo array de IDs das notificações agendadas (4 notificações entre o horário do alarme e 7:00 AM)
- `lastAlarmScheduleDate`: Data (formato "YYYY-MM-DD") da última vez que o alarme foi agendado

**Gender Field Details**:
- `gender`: Campo opcional que armazena o gênero do usuário ("male", "female", ou "other")
- O valor é buscado primeiro do campo `gender` do user, depois de `quizData.responses.gender`, e por último do lead relacionado (via `appId` ou `email`)
- Se não encontrar em nenhum lugar, o valor padrão é "male"
- O usuário pode editar o gender no perfil a qualquer momento
- Quando o usuário altera o gender, o valor é salvo tanto no documento `users` quanto no `leads` relacionado (atualizando `quizResponses.gender`)
- Isso garante consistência entre os dados do user e do lead original

**Example**:
```json
{
  "uid": "firebase_uid_123",
  "email": "user@example.com",
  "displayName": "João Silva",
  "createdAt": "2024-01-15T11:00:00Z",
  "updatedAt": "2024-01-20T14:30:00Z",
  "isPremium": true,
  "subscriptionStatus": "active",
  "appId": "ABC123DEF456",
  "quizCompleted": true,
  "quizData": {
    "responses": {
      "name": "João Silva",
      "gender": "male",
      "challengeSelect": "medium",
      "goals": ["buyCar", "getInShape"]
    },
    "completedAt": "2024-01-15T10:35:00Z"
  },
  "totalFocusTime": 1250,
  "focusSessionsCount": 45,
  "longestStreak": 12,
  "currentStreak": 5,
  "settings": {
    "language": "pt",
    "notifications": true,
    "dailyAlarmEnabled": true,
    "dailyAlarmNotificationId": "[\"notification-id-1\", \"notification-id-2\"]",
    "lastAlarmScheduleDate": "2024-01-20",
  },
  "alarmTime": "06:30",
  "gender": "male"
}
```

---

### 3. `blockedApps` Collection
Lista de apps bloqueados por cada usuário.

**Document ID**: `{userId}` (ex: "firebase_uid_123")

**Structure**:
```typescript
{
  userId: string;                   // UID do usuário
  apps: {                           // Map de apps bloqueados
    [safePackageName: string]: {    // Key = packageName com pontos substituídos por underscores
      appName: string;              // Nome do app (ex: Instagram)
      packageName: string;          // Bundle ID original do app
      isBlocked: boolean;           // Se está bloqueado ou não
      icon?: string;                // Emoji ou URL do ícone
      iconUrl?: string;             // URL do ícone real da App Store
      blockedAt?: Timestamp;        // Quando foi bloqueado
      unblockedAt?: Timestamp;      // Quando foi desbloqueado
      updatedAt: Timestamp;         // Última atualização deste app
    }
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

**First Purchase Flow**:
- Após a primeira compra bem-sucedida, o sistema verifica se o usuário já possui apps bloqueados
- Se `apps` estiver vazio ou não existir, o usuário é direcionado para a tela de seleção de apps (`QuizAppSelection`)
- Na tela de seleção, o usuário é instruído a bloquear apps recomendados (Instagram, YouTube, TikTok)
- Após selecionar os apps, o documento `blockedApps` é atualizado com os apps selecionados
- Se o usuário já possui apps bloqueados, ele é direcionado diretamente para a tela inicial (`NewHomeScreen`)
- Esta verificação é feita através de `blockedAppsService.getActiveBlockedApps(userId)`

**Important**: Keys no map `apps` usam packageName com pontos substituídos por underscores para evitar nested maps no Firestore.
- Original: `com.burbn.instagram`
- Key no Firestore: `com_burbn_instagram`
- Mas o campo `packageName` dentro do objeto mantém o original

**Example**:
```json
{
  "userId": "firebase_uid_123",
  "apps": {
    "com_burbn_instagram": {
      "appName": "Instagram",
      "packageName": "com.burbn.instagram",
      "isBlocked": true,
      "icon": "📷",
      "iconUrl": "https://is1-ssl.mzstatic.com/.../512x512bb.jpg",
      "blockedAt": "2024-01-20T10:00:00Z",
      "updatedAt": "2024-01-20T10:00:00Z"
    },
    "com_zhiliaoapp_musically": {
      "appName": "TikTok",
      "packageName": "com.zhiliaoapp.musically",
      "isBlocked": true,
      "icon": "🎵",
      "blockedAt": "2024-01-20T10:05:00Z",
      "updatedAt": "2024-01-20T10:05:00Z"
    },
    "com_google_ios_youtube": {
      "appName": "YouTube",
      "packageName": "com.google.ios.youtube",
      "isBlocked": false,
      "icon": "📺",
      "unblockedAt": "2024-01-20T11:00:00Z",
      "updatedAt": "2024-01-20T11:00:00Z"
    }
  },
  "createdAt": "2024-01-20T10:00:00Z",
  "updatedAt": "2024-01-20T11:00:00Z"
}
```

**Benefits:**
- 1 documento por usuário (melhor performance)
- 1 leitura busca todos os apps
- Atualizações são atômicas
- Menor custo de leitura/escrita

**First Purchase Flow**:
- Após a primeira compra bem-sucedida, o sistema verifica se o usuário já possui apps bloqueados
- Se `apps` estiver vazio ou não existir, o usuário é direcionado para a tela de seleção de apps (`QuizAppSelection`)
- Na tela de seleção, o usuário é instruído a bloquear apps recomendados (Instagram, YouTube, TikTok)
- Após selecionar os apps, o documento `blockedApps` é atualizado com os apps selecionados
- Se o usuário já possui apps bloqueados, ele é direcionado diretamente para a tela inicial (`NewHomeScreen`)
- Esta verificação é feita através de `blockedAppsService.getActiveBlockedApps(userId)`

---

### 4. `focusSessions` Collection
Armazena histórico de todas as sessões de foco.

**Document ID**: Auto-generated

**Structure**:
```typescript
{
  id: string;                       // ID da sessão
  userId: string;                   // UID do usuário
  duration: number;                 // Duração em minutos
  startedAt: Timestamp;             // Início da sessão
  endedAt: Timestamp;               // Fim da sessão
  type?: string;                    // "pomodoro", "deep_work", "custom"
  completed: boolean;               // Se completou ou abandonou
  blockedApps?: string[];           // Apps bloqueados durante sessão
}
```

**Example**:
```json
{
  "id": "session_123",
  "userId": "firebase_uid_123",
  "duration": 25,
  "startedAt": "2024-01-20T10:00:00Z",
  "endedAt": "2024-01-20T10:25:00Z",
  "type": "pomodoro",
  "completed": true,
  "blockedApps": ["instagram", "tiktok"]
}
```

---

### 5. `dailyStats` Collection
Estatísticas agregadas por dia (para gráficos e análises).

**Document ID**: `{userId}_{date}` (ex: "firebase_uid_123_2024-01-20")

**Structure**:
```typescript
{
  userId: string;                   // UID do usuário
  date: string;                     // Data no formato "YYYY-MM-DD"
  totalFocusTime: number;           // Total de minutos de foco no dia
  sessionsCount: number;            // Número de sessões no dia
  completedSessions: number;        // Sessões completadas
  abandonedSessions: number;         // Sessões abandonadas
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

**Example**:
```json
{
  "userId": "firebase_uid_123",
  "date": "2024-01-20",
  "totalFocusTime": 120,
  "sessionsCount": 5,
  "completedSessions": 4,
  "abandonedSessions": 1,
  "createdAt": "2024-01-20T00:00:00Z",
  "updatedAt": "2024-01-20T23:59:59Z"
}
```

---

### 6. `rewards` Collection
Armazena recompensas disponíveis para os usuários.

**Document ID**: Auto-generated

**Structure**:
```typescript
{
  name: string;                      // Nome da recompensa
  value: number;                      // Valor da recompensa (em pontos/moeda)
  description?: string;                // Descrição da recompensa (suporta quebras de linha - \n)
  imageUrl?: string;                  // URL da imagem da recompensa (DEPRECATED - mantido para compatibilidade)
  images?: Array<{                    // Array de imagens da recompensa (até 8 imagens)
    url: string;                      // URL da imagem (armazenada em Firebase Storage em rewards/images/)
    index: number;                    // Índice de ordenação (usado para ordenar as imagens)
  }>;
  earnedBy?: Array<{                  // Array de usuários que obtiveram esta recompensa
    userId: string;                   // UID do usuário
    earnedAt: Timestamp;              // Data/hora em que o usuário obteve a recompensa
  }>;
  deleted?: boolean;                  // Soft delete - se true, o item foi excluído (não aparece nas listagens)
  createdAt: Timestamp;               // Data de criação da recompensa
  updatedAt: Timestamp;              // Última atualização
}
```

**Storage Structure**:
- Imagens são armazenadas em: `rewards/images/{timestamp}_{filename}`
- Nomes de arquivos incluem timestamp para evitar conflitos
- Cada recompensa pode ter até 8 imagens
- As imagens são ordenadas pelo campo `index` (menor número = aparece primeiro)

**Image Ordering**:
- O campo `index` em cada imagem define a ordem de apresentação
- Imagens são ordenadas por `index` (ascendente)
- A primeira imagem (menor `index`) é exibida na tabela/listagem
- O `index` pode ser atualizado via drag and drop na interface admin

**Example - Multiple Images**:
```json
{
  "name": "Badge de 7 dias",
  "value": 100,
  "description": "Esta recompensa é concedida aos usuários que completam 7 dias consecutivos de foco.\n\nRequisitos:\n- 7 dias seguidos\n- Mínimo de 25 minutos por dia\n- Sem interrupções",
  "images": [
    {
      "url": "https://firebasestorage.googleapis.com/.../rewards/images/1234567890_badge_front.png",
      "index": 1
    },
    {
      "url": "https://firebasestorage.googleapis.com/.../rewards/images/1234567890_badge_back.png",
      "index": 2
    }
  ],
  "earnedBy": [
    {
      "userId": "firebase_uid_123",
      "earnedAt": "2024-01-20T10:00:00Z"
    },
    {
      "userId": "firebase_uid_456",
      "earnedAt": "2024-01-21T14:30:00Z"
    }
  ],
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-20T15:00:00Z"
}
```

**Example - Legacy Format (Single Image)**:
```json
{
  "name": "Badge de 7 dias",
  "value": 100,
  "description": "Esta recompensa é concedida aos usuários que completam 7 dias consecutivos de foco.",
  "imageUrl": "https://firebasestorage.googleapis.com/.../rewards/images/1234567890_badge.png",
  "earnedBy": [
    {
      "userId": "firebase_uid_123",
      "earnedAt": "2024-01-20T10:00:00Z"
    }
  ],
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-20T15:00:00Z"
}
```

**Important Notes**:
- O campo `description` é opcional e suporta quebras de linha (caractere `\n`)
- Quebras de linha são preservadas quando o texto é salvo no Firestore
- Ao exibir a descrição, use `white-space: pre-wrap` ou `white-space: pre-line` no CSS para preservar as quebras de linha
- O campo `images` é um array que pode conter até 8 imagens
- Cada imagem no array possui `url` e `index` para ordenação
- O campo `imageUrl` é mantido para compatibilidade com dados antigos
- Se `images` estiver presente e não vazio, ele tem prioridade sobre `imageUrl`
- Se `images` estiver vazio ou ausente, o sistema usa `imageUrl` para compatibilidade
- O campo `earnedBy` é um array que pode crescer conforme usuários obtêm a recompensa
- Quando um usuário obtém uma recompensa, um novo objeto é adicionado ao array `earnedBy` com `userId` e `earnedAt`
- A contagem de usuários que obtiveram a recompensa é calculada pelo tamanho do array `earnedBy`
- O campo `deleted` é usado para soft delete - quando `true`, o item não aparece nas listagens, mas permanece no banco de dados
- Imagens são opcionais, mas recomendadas para melhor UX

---

### 7. `marketplace` Collection
Armazena itens disponíveis para compra no marketplace.

**Document ID**: Auto-generated

**Structure**:
```typescript
{
  owner: string;                      // Nome do proprietário do item
  name: string;                       // Nome do item
  description: string;                // Descrição do item
  value: number;                      // Valor do item (em pontos/moeda)
  type: "video" | "presencialEvent" | "onlineEvent" | "community";  // Tipo do item
  imageUrl?: string;                  // URL da imagem do item (armazenada em Firebase Storage em marketplace/images/)
  
  // Campos condicionais baseados no type:
  
  // Se type === "video"
  videoUrl?: string;                  // URL do vídeo
  
  // Se type === "presencialEvent"
  eventDate?: Timestamp;              // Data do evento
  eventTime?: string;                  // Horário do evento (formato HH:mm)
  eventLocation?: string;             // Local do evento
  
  // Se type === "onlineEvent"
  onlineEventLink?: string;           // Link do evento online
  onlineEventTime?: string;           // Horário do evento (formato HH:mm)
  
  // Se type === "community"
  communityLink?: string;             // Link da comunidade
  communityName?: string;             // Nome da comunidade
  
  purchasedBy?: Array<{               // Array de usuários que compraram este item
    userId: string;                    // UID do usuário
    purchasedAt: Timestamp;           // Data/hora em que o usuário comprou o item
  }>;
  
  deleted?: boolean;                  // Soft delete - se true, o item foi excluído (não aparece nas listagens)
  createdAt: Timestamp;               // Data de criação do item
  updatedAt: Timestamp;               // Última atualização
}
```

**Type Options**:
- `"video"`: Item de vídeo - requer `videoUrl`
- `"presencialEvent"`: Evento presencial - requer `eventDate`, `eventTime`, `eventLocation`
- `"onlineEvent"`: Evento online - requer `onlineEventLink`, `onlineEventTime`
- `"community"`: Comunidade - requer `communityLink`, `communityName`

**Example - Video**:
```json
{
  "owner": "João Silva",
  "name": "Curso de Produtividade",
  "description": "Aprenda técnicas avançadas de produtividade",
  "value": 150,
  "type": "video",
  "videoUrl": "https://example.com/video/123",
  "purchasedBy": [
    {
      "userId": "firebase_uid_123",
      "purchasedAt": "2024-01-20T10:00:00Z"
    }
  ],
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-20T15:00:00Z"
}
```

**Example - Presencial Event**:
```json
{
  "owner": "Maria Santos",
  "name": "Workshop de Liderança",
  "description": "Workshop presencial sobre liderança",
  "value": 200,
  "type": "presencialEvent",
  "eventDate": "2024-02-15T00:00:00Z",
  "eventTime": "14:00",
  "eventLocation": "São Paulo, SP - Centro de Convenções",
  "purchasedBy": [],
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

**Example - Online Event**:
```json
{
  "owner": "Pedro Costa",
  "name": "Webinar de Marketing Digital",
  "description": "Webinar sobre estratégias de marketing",
  "value": 100,
  "type": "onlineEvent",
  "onlineEventLink": "https://zoom.us/j/123456789",
  "onlineEventTime": "19:00",
  "purchasedBy": [
    {
      "userId": "firebase_uid_456",
      "purchasedAt": "2024-01-18T12:00:00Z"
    }
  ],
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-18T12:00:00Z"
}
```

**Example - Community**:
```json
{
  "owner": "Ana Oliveira",
  "name": "Comunidade de Empreendedores",
  "description": "Acesso exclusivo à comunidade de empreendedores",
  "value": 50,
  "type": "community",
  "communityLink": "https://discord.gg/example",
  "communityName": "Empreendedores Brasil",
  "purchasedBy": [
    {
      "userId": "firebase_uid_789",
      "purchasedAt": "2024-01-20T08:00:00Z"
    }
  ],
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-20T08:00:00Z"
}
```

**Important Notes**:
- O campo `purchasedBy` é um array que cresce conforme usuários compram o item
- Quando um usuário compra um item, um novo objeto é adicionado ao array `purchasedBy` com `userId` e `purchasedAt`
- A contagem de compradores é calculada pelo tamanho do array `purchasedBy`
- O campo `deleted` é usado para soft delete - quando `true`, o item não aparece nas listagens, mas permanece no banco de dados
- Campos condicionais são validados no frontend antes de salvar
- Apenas os campos relevantes para o tipo selecionado são salvos (outros são definidos como `null`)

---

## Data Flow

### 1. Quiz Flow (Before Account Creation)
```
1. App starts → Generate appId
2. Create document in 'leads' collection with appId
3. User answers quiz → Update 'leads' document with each response
   - Responses saved using stepId as key in quizResponses
   - Name, email, age saved directly on lead document
4. Quiz complete → Set quizCompletedAt in 'leads'
```

**Sync Behavior**:
- Sync happens when user moves to next step (not on every data change)
- Prevents infinite loops and excessive writes
- Each step response is saved individually using `updateQuizResponse(appId, stepId, response)`
- User info (name, email, age) is saved separately using `updateLeadInfo(appId, { name, email, age })`

### 2. Account Creation Flow
```
1. User creates account with email from quiz
2. Find 'leads' document by email
3. Create 'users' document with:
   - Firebase Auth UID
   - Email, name from quiz
   - quizData.responses from 'leads'.quizResponses
   - quizData.completedAt from 'leads'.quizCompletedAt
   - appId reference
4. Update 'leads' document: convertedToUser = true, userId = uid
```

### 3. Focus Session Flow
```
1. User starts focus session
2. Log to 'focusSessions' collection
3. On session end:
   - Update session document (endedAt, completed)
   - Update 'users' totalFocusTime
   - Update/Create 'dailyStats' for today
   - Update streak if applicable
```

### 4. Reward Earned Flow
```
1. User completes an achievement/milestone
2. System identifies which reward should be granted
3. Update 'rewards' document:
   - Add new entry to 'earnedBy' array with:
     - userId: user's UID
     - earnedAt: current timestamp
4. Optionally update 'users' document to track user's earned rewards
```

**Note**: The `earnedBy` array in rewards documents tracks all users who have earned that specific reward, allowing for analytics and display of who earned what reward and when.

### 5. Marketplace Purchase Flow
```
1. User purchases a marketplace item
2. System identifies which item was purchased
3. Update 'marketplace' document:
   - Add new entry to 'purchasedBy' array with:
     - userId: user's UID
     - purchasedAt: current timestamp
4. Optionally update 'users' document to track user's purchased items
```

**Note**: The `purchasedBy` array in marketplace documents tracks all users who have purchased that specific item, allowing for analytics and display of who purchased what item and when.

### 6. First Purchase & App Selection Flow
```
1. User completes purchase (subscription/premium)
2. System updates 'users' document:
   - Set isPremium: true
   - Set quizCompleted: true
3. System checks 'blockedApps' document for user:
   - If apps map is empty or document doesn't exist:
     → Navigate to App Selection screen (QuizAppSelection)
     → User is instructed to block recommended apps (Instagram, YouTube, TikTok)
     → User opens native iOS Screen Time picker
     → Selected apps are saved to 'blockedApps' document
     → Navigate to Home screen
   - If apps map has entries:
     → Navigate directly to Home screen (skip app selection)
4. After app selection, 'blockedApps' document is updated:
   - New apps are added to apps map with:
     - appName: Display name from iOS
     - packageName: Bundle ID
     - isBlocked: true
     - blockedAt: current timestamp
     - iconUrl: Fetched from App Store API (if available)
```

**Important Notes**:
- The app selection screen only appears on the first purchase
- Subsequent purchases or app reinstallations skip the app selection if apps are already blocked
- The check is performed using `blockedAppsService.getActiveBlockedApps(userId)`
- If the result is an empty array, the user is shown the app selection screen
- The native iOS Screen Time picker is opened via `blockedAppsFirestoreService.openAppPicker(userId)`

---

## Quiz Data Types Reference

### IQuizData Interface
```typescript
{
  // Step 0 - Nome
  name: string;
  
  // Step 1 - Gênero
  gender: string;
  
  // Step 2 - Descrição da vida
  lifeDescription: string;
  
  // Step 3 - Razão principal
  mainReason: string;
  
  // Step 4 - Escolha do desafio
  challengeLevel: string;        // "easy", "medium", "hard"
  challengeDuration: string;     // "21", "40", "90" (dias)
  
  // Step 5 - Wallpaper
  wallpaper: string;              // Índice do wallpaper
  
  // Step 6 - Última vez protagonista
  lastTimeProtagonist: string;
  
  // Step 7 - Motivação diária
  dailyMotivation: string;
  
  // Step 8 - Hábitos prejudiciais
  harmfulHabits: string;
  
  // Step 9 - Metas
  goals: string[];                // Array de metas selecionadas
  
  // Step 10 - Horas perdidas por semana
  weeklyDistractionHours: string; // "0" a "168"
  
  // Step 7 - Idade
  age: string;                    // Idade como string
  
  // Step 6 - Ocupação
  occupation: string;
}
```

### Quiz Step Options Reference

**Gender Options**:
- `"male"` - Masculino
- `"female"` - Feminino
- `"other"` - Outro

**Life Description Options**:
- `"fullySatisfied"` - Estou plenamente satisfeito
- `"goodAndImproving"` - Estou bem e quero me aprimorar
- `"moreOrLess"` - Estou mais ou menos
- `"oftenSad"` - Costumo ficar triste com frequência e raramente me sinto feliz
- `"needHelp"` - Estou no fundo do poço e preciso de ajuda

**Main Reason Options**:
- `"lackMotivation"` - Falta de motivação e disciplina
- `"improveCareer"` - Melhorar meus estudos e carreira
- `"overcomePorn"` - Superar vício em pornografia
- `"gainMuscle"` - Ganhar massa muscular e ficar em forma
- `"becomeImpressive"` - Me tornar um {{gender}} impressionante

**Challenge Level Options**:
- `"easy"` - Fácil (21 dias)
- `"medium"` - Médio (40 dias)
- `"hard"` - Difícil (90 dias)

**Goals Options** (multi-select):
- `"buyCar"` - Comprar um carro
- `"getInShape"` - Ter um shape respeitável
- `"buildCareer"` - Construir uma carreira bem-sucedida
- `"findLove"` - Encontrar o amor da minha vida
- `"buyHouse"` - Comprar uma casa
- `"makeFamilyProud"` - Dar orgulho à minha família

**Harmful Habits Options**:
- `"smoking"` - Fumar
- `"masturbation"` - Masturbação
- `"alcohol"` - Álcool
- `"drugs"` - Drogas
- `"noneOfTheAbove"` - Nenhuma das opções

**Weekly Distraction Hours**:
- Range: `"0"` to `"168"` (0 a 168 horas por semana)
- Capturado via slider customizado

---

### 8. `protocols` Collection
Armazena protocolos de tarefas para o app mobile.

**Document ID**: Auto-generated

**Structure**:
```typescript
{
  time: string;                      // Horário do protocolo (formato HH:mm)
  title: string;                     // Título do protocolo
  description: string;               // Descrição do protocolo
  imageUrl?: string;                 // URL da imagem do protocolo (armazenada em Firebase Storage em protocols/images/)
  isDaily?: boolean;                 // Se ativa modo diário (comportamento especial no app)
  isSleepMode?: boolean;             // Se ativa modo sono (comportamento especial no app)
  needFocus?: boolean;               // Se requer sessão de foco para completar
  order?: number;                    // Ordem de apresentação no app (usado para ordenação, menor número = aparece primeiro)
  deleted?: boolean;                 // Soft delete - se true, o item foi excluído (não aparece nas listagens)
  createdAt: Timestamp;              // Data de criação
  updatedAt: Timestamp;              // Última atualização
}
```

**Storage Structure**:
- Imagens são armazenadas em: `protocols/images/{timestamp}_{filename}`
- Nomes de arquivos incluem timestamp para evitar conflitos

**Special Modes**:
- `isDaily: true`: Indica que este protocolo deve ter comportamento especial para tarefas de diário no app mobile
- `isSleepMode: true`: Indica que este protocolo deve ter comportamento especial para modo sono no app mobile
- `needFocus: true`: Indica que este protocolo requer uma sessão de foco para ser completado
- Ambos podem ser `true` simultaneamente se o protocolo aplicar a ambos os modos

**Ordering**:
- O campo `order` é usado para definir a ordem de apresentação dos protocolos no app mobile
- Protocolos são ordenados por `order` (menor número aparece primeiro)
- Se um protocolo não tiver `order`, ele será ordenado por `createdAt` (mais antigo primeiro)
- O campo `order` pode ser atualizado via drag and drop na interface admin
- Quando um novo protocolo é criado, ele recebe o maior `order` existente + 1

**Example**:
```json
{
  "time": "08:00",
  "title": "Rotina Matinal",
  "description": "Protocolo de atividades matinais para começar o dia",
  "imageUrl": "https://firebasestorage.googleapis.com/.../protocols/images/1234567890_morning.png",
  "isDaily": true,
  "isSleepMode": false,
  "order": 1,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-20T15:00:00Z"
}
```

**Example - Sleep Mode**:
```json
{
  "time": "22:00",
  "title": "Preparação para Sono",
  "description": "Protocolo de relaxamento antes de dormir",
  "imageUrl": "https://firebasestorage.googleapis.com/.../protocols/images/1234567890_sleep.png",
  "isDaily": false,
  "isSleepMode": true,
  "order": 5,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

**Important Notes**:
- O campo `time` é usado pelo app mobile para agendar/ordenar protocolos
- O campo `order` define a ordem de apresentação dos protocolos (menor número = aparece primeiro)
- Os campos `isDaily`, `isSleepMode` e `needFocus` são flags booleanas que indicam comportamentos especiais
- O campo `needFocus` indica que o protocolo requer uma sessão de foco para ser completado
- O campo `deleted` é usado para soft delete - quando `true`, o item não aparece nas listagens, mas permanece no banco de dados
- O app mobile deve verificar esses flags para aplicar lógica diferente conforme necessário
- Imagens são opcionais, mas recomendadas para melhor UX
- A ordenação no app mobile deve ser: primeiro por `order` (ascendente), depois por `time` (ascendente) se `order` for igual

---

### 9. `backlogColumns` Collection
Armazena as colunas do backlog (estilo Trello/Kanban).

**Document ID**: Auto-generated

**Structure**:
```typescript
{
  name: string;                     // Nome da coluna
  order: number;                    // Ordem de apresentação (menor número = aparece primeiro)
  createdAt: Timestamp;             // Data de criação
  updatedAt: Timestamp;             // Última atualização
}
```

**Example**:
```json
{
  "name": "To Do",
  "order": 1,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

**Important Notes**:
- As colunas são ordenadas pelo campo `order`
- Colunas podem ser criadas, editadas e excluídas
- Ao excluir uma coluna, todos os cards associados são excluídos também

---

### 10. `backlogCards` Collection
Armazena os cards do backlog (itens de tarefa).

**Document ID**: Auto-generated

**Structure**:
```typescript
{
  title: string;                    // Título do card
  description?: string;             // Descrição do card (opcional)
  columnId: string;                  // ID da coluna à qual o card pertence
  order: number;                    // Ordem dentro da coluna (menor número = aparece primeiro)
  color?: string;                    // Cor de status do card (red, orange, yellow, green, blue, purple, pink, gray, ou vazio)
  createdAt: Timestamp;             // Data de criação
  updatedAt: Timestamp;             // Última atualização
}
```

**Color Options**:
- `""` (vazio) - Sem cor
- `"red"` - Vermelho (#ef4444)
- `"orange"` - Laranja (#f97316)
- `"yellow"` - Amarelo (#eab308)
- `"green"` - Verde (#22c55e)
- `"blue"` - Azul (#3b82f6)
- `"purple"` - Roxo (#a855f7)
- `"pink"` - Rosa (#ec4899)
- `"gray"` - Cinza (#6b7280)

**Example**:
```json
{
  "title": "Implementar feature X",
  "description": "Desenvolver a funcionalidade X com todas as validações",
  "columnId": "abc123",
  "order": 1,
  "color": "green",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-20T15:00:00Z"
}
```

**Important Notes**:
- Cards são ordenados pelo campo `order` dentro de cada coluna
- Cards podem ser movidos entre colunas (atualizando `columnId` e `order`)
- A cor é usada para indicar status ou prioridade visualmente
- Cards podem ser criados, editados e excluídos
- Ao excluir uma coluna, todos os cards associados são excluídos também

---

### 11. `completedDays` Collection
Armazena o histórico de dias completos para cada usuário (quando todas as tarefas do dia foram concluídas).

**Document ID**: `{userId}` (ex: "firebase_uid_123")

**Structure**:
```typescript
{
  userId: string;                   // UID do usuário
  completedDays: {                  // Map de dias completos
    [date: string]: {                // Key = data no formato "YYYY-MM-DD"
      completedTasks: string[];      // Array de IDs de protocolos completados no dia
      totalTasks: number;            // Total de tarefas disponíveis neste dia (para validação histórica)
      allTasksCompleted: boolean;    // Se todas as tarefas do dia foram completadas
      journalResponses?: {           // Respostas de journaling diário (apenas para protocolos com isDaily: true)
        [protocolId: string]: {      // Key = ID do protocolo
          dayReview: string;         // Resposta para "Como foi o seu dia?"
          gratitude: string;         // Resposta para "Pelo que você é grato hoje?"
          learned: string;           // Resposta para "O que aprendeu?"
        }
      };
      earnedRewardId?: string;       // ID da recompensa ganha no dia (se todas as tarefas foram completadas)
      inCourseTasks?: IInCourseTask[]; // Tarefas em andamento (quando o timer está rodando)
      wokeUpOnTime?: boolean;        // Se o usuário acordou a tempo (antes das 7:00 AM)
      sawFailure?: boolean;          // Se o usuário viu a mensagem de falha (quando não acordou a tempo)
      wokeUpTime?: Timestamp;        // Horário em que o usuário marcou que acordou (quando clicou em "Acordei" ou "Entendi")
      sleepModeStartedAt?: Timestamp; // Horário em que o usuário iniciou o modo sono (se o protocolo tiver isSleepMode: true)
      createdAt: Timestamp;          // Data de criação do registro do dia
      updatedAt: Timestamp;         // Última atualização
    }
  };
  currentDay: number;               // Dia atual do protocolo (começa em 1)
  longestStreak: number;            // Maior sequência de dias consecutivos completos
  createdAt: Timestamp;             // Data de criação do documento
  updatedAt: Timestamp;             // Última atualização
}
```

**Day Calculation Logic**:
- Se o usuário não tem nenhum dia salvo com todas as tarefas completas, está no dia 1
- Se o usuário está no dia 20 e não completa todas as tarefas de um dia, volta ao dia 1
- O `currentDay` é calculado baseado em dias consecutivos completos terminando no último dia completo
- **Nova Lógica de Avanço de Dia**:
  - Se o último dia completo foi ontem (1 dia atrás), hoje o usuário avança para o próximo dia

**Wake Up Logic**:
- `wokeUpOnTime`: Indica se o usuário marcou que acordou antes das 7:00 AM (horário limite). Se `true`, o usuário pode acessar as tarefas. Se `false` ou `undefined`, o usuário não pode acessar as tarefas até marcar que acordou ou ver a mensagem de falha.
- `sawFailure`: Indica se o usuário viu a mensagem de falha (quando não acordou a tempo). Usado para garantir que o modal de falha seja exibido até que o usuário confirme que viu a mensagem. Se o usuário não acordou a tempo e não viu a falha, o modal continuará sendo exibido mesmo depois das 7:00 AM.
- `wokeUpTime`: Timestamp do horário em que o usuário marcou que acordou. É salvo quando o usuário clica em "Acordei" ou "Entendi" na modal. Se o usuário clicar em "Entendi" (após ver a falha), o horário também será salvo caso ainda não tenha sido registrado.
  - Se o último dia completo foi hoje (0 dias atrás), o usuário permanece no dia atual
  - Se o último dia completo foi há mais de 1 dia, o usuário volta para o dia 1
  - O cálculo considera o timezone local do dispositivo do usuário
  - O `currentDay` é recalculado automaticamente sempre que `getCurrentDay()` é chamado
  - Se o valor calculado for diferente do valor salvo, o banco de dados é atualizado automaticamente
- O `longestStreak` é a maior sequência de dias consecutivos completos já alcançada (em qualquer momento da história)

**Sleep Mode Logic**:
- `sleepModeStartedAt`: Timestamp do horário em que o usuário iniciou o modo sono (quando clica em "Iniciar" em um protocolo com `isSleepMode: true`). Este campo é salvo imediatamente quando o usuário inicia o modo sono, mesmo que o timer ainda não tenha expirado.
- **Importante**: Se o modo sono foi iniciado (`sleepModeStartedAt` está presente), o dia não deve ser considerado como falho, mesmo que o usuário não complete todas as tarefas ou só abra o app no dia seguinte. Isso evita que o streak seja resetado quando o usuário inicia o modo sono mas não volta ao app até o próximo dia.
- O modo sono funciona como uma tarefa normal (com timer), mas o fato de ter sido iniciado protege o dia de ser considerado como falho. O dia só será considerado completo quando todas as tarefas forem completadas (`allTasksCompleted: true`), mas o dia não será considerado como falho se o modo sono foi iniciado.

**Example**:
```json
{
  "userId": "firebase_uid_123",
  "completedDays": {
    "2024-01-20": {
      "completedTasks": ["protocol_1", "protocol_2", "protocol_3"],
      "totalTasks": 3,
      "allTasksCompleted": true,
      "journalResponses": {
        "protocol_1": {
          "dayReview": "Foi um dia produtivo, consegui finalizar vários projetos importantes.",
          "gratitude": "Sou grato pela minha família e pela oportunidade de crescer profissionalmente.",
          "learned": "Aprendi que organização e planejamento são fundamentais para o sucesso."
        }
      },
      "earnedRewardId": "reward_abc123",
      "createdAt": "2024-01-20T08:00:00Z",
      "updatedAt": "2024-01-20T23:59:59Z"
    },
    "2024-01-21": {
      "completedTasks": ["protocol_1", "protocol_2"],
      "totalTasks": 3,
      "allTasksCompleted": false,
      "sleepModeStartedAt": "2024-01-21T22:00:00Z",
      "createdAt": "2024-01-21T08:00:00Z",
      "updatedAt": "2024-01-21T22:00:00Z"
    }
  },
  "currentDay": 1,
  "longestStreak": 5,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-21T12:00:00Z"
}
```

**Important Notes**:
- Apenas dias com `allTasksCompleted: true` contam para o cálculo do `currentDay`
- Se um dia não tem todas as tarefas completas, o `currentDay` é resetado para 1
- O cálculo de dias consecutivos é feito de hoje para trás
- Cada tarefa completada é salva individualmente no array `completedTasks`
- Quando todas as tarefas do dia são completadas, `allTasksCompleted` é definido como `true`
- O campo `totalTasks` armazena quantas tarefas estavam disponíveis naquele dia específico
- Isso garante que dias anteriores não sejam invalidados quando novas tarefas são adicionadas
- A validação compara `completedTasks.length` com `totalTasks` (não com o total atual de tarefas)
- O campo `journalResponses` é opcional e só é preenchido quando o usuário completa uma tarefa com `isDaily: true`
- Cada protocolo de journaling (isDaily: true) pode ter suas respostas salvas no campo `journalResponses[protocolId]`
- As respostas do journaling incluem três campos: `dayReview` (Como foi o seu dia?), `gratitude` (Pelo que você é grato hoje?), e `learned` (O que aprendeu?)
- As respostas são strings que podem estar vazias se o usuário não preencheu algum campo
- Múltiplos protocolos de journaling no mesmo dia podem ter suas respostas salvas no mesmo objeto `journalResponses`
- O campo `earnedRewardId` é opcional e só é preenchido quando o usuário completa todas as tarefas e ganha uma recompensa naquele dia
- Cada dia pode ter apenas uma recompensa ganha (a primeira disponível que o usuário ainda não ganhou)
- A recompensa é concedida quando o usuário completa todas as tarefas e está na imagem de ordem 6 (última antes da imagem de maior índice)

---

## Firebase Storage Structure

### User Profile Photos
Fotos de perfil dos usuários são armazenadas no Firebase Storage.

**Storage Path**: `user-profiles/photos/{userId}_{timestamp}.jpg`

**Structure**:
- Cada foto é nomeada com o formato: `{userId}_{timestamp}.jpg`
- O `timestamp` garante que cada upload tenha um nome único
- Fotos são armazenadas em formato JPEG com qualidade de 0.8
- Fotos são redimensionadas para aspecto 1:1 (quadrado) antes do upload

**Upload Flow**:
1. Usuário seleciona imagem da galeria do dispositivo
2. Imagem é redimensionada para 1:1 (quadrado)
3. Imagem é convertida para blob
4. Upload para Firebase Storage em `user-profiles/photos/{userId}_{timestamp}.jpg`
5. URL de download é obtida
6. URL é salva no campo `photoURL` do documento do usuário em Firestore

**Usage**:
- A foto aparece no `ProfileScreen` quando o usuário toca no avatar
- A foto aparece no `TabBar` no ícone de perfil
- A URL é carregada do Firestore quando o usuário faz login

**Important Notes**:
- Apenas uma foto por usuário (novo upload substitui a anterior)
- Permissões de acesso à galeria são solicitadas antes de abrir o seletor
- Durante o upload, um loading animation (Lottie) é exibido sobre o avatar
- A foto é exibida em formato circular (border-radius: 50%)

---

## Indexes Required

### Compound Indexes
1. **leads**: `email` (ascending) + `convertedToUser` (ascending)
2. **focusSessions**: `userId` (ascending) + `startedAt` (descending)
3. **dailyStats**: `userId` (ascending) + `date` (descending)

### Single Field Indexes
1. **leads**: `appId`
2. **users**: `email`
3. **blockedApps**: `userId`
4. **focusSessions**: `userId`
5. **rewards**: `createdAt` (for sorting by creation date)
6. **marketplace**: `type` (for filtering by item type)
7. **marketplace**: `createdAt` (for sorting by creation date)
8. **protocols**: `time` (for sorting by time)
9. **protocols**: `isDaily` (for filtering daily protocols)
10. **protocols**: `isSleepMode` (for filtering sleep mode protocols)
11. **backlogColumns**: `order` (for sorting columns)
12. **backlogCards**: `columnId` (for filtering cards by column)
13. **backlogCards**: `order` (for sorting cards within a column)
14. **completedDays**: `userId` (for querying user's completed days)

---

## Security Rules (Firestore Rules)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Leads - can be created/updated before auth
    match /leads/{appId} {
      allow read, write: if true; // Open for quiz flow
    }
    
    // Users - only authenticated users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Blocked Apps - only authenticated users can read/write their own blocked apps
    match /blockedApps/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Focus Sessions - only authenticated users can read/write their own sessions
    match /focusSessions/{sessionId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    
    // Daily Stats - only authenticated users can read/write their own stats
    match /dailyStats/{statId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow write: if request.auth != null && request.resource.data.userId == request.auth.uid;
    }
    
    // Rewards - admin can read/write, users can read
    match /rewards/{rewardId} {
      allow read: if true; // All authenticated users can read rewards
      allow write: if request.auth != null; // Only authenticated users (admin) can create/update rewards
    }
    
    // Marketplace - admin can read/write, users can read
    match /marketplace/{itemId} {
      allow read: if true; // All authenticated users can read marketplace items
      allow write: if request.auth != null; // Only authenticated users (admin) can create/update items
    }
    
    // Protocols - admin can read/write, users can read
    match /protocols/{protocolId} {
      allow read: if true; // All authenticated users can read protocols
      allow write: if request.auth != null; // Only authenticated users (admin) can create/update protocols
    }
    
    // Backlog Columns - admin can read/write
    match /backlogColumns/{columnId} {
      allow read, write: if request.auth != null; // Only authenticated users (admin) can access
    }
    
    // Backlog Cards - admin can read/write
    match /backlogCards/{cardId} {
      allow read, write: if request.auth != null; // Only authenticated users (admin) can access
    }
    
    // Completed Days - only authenticated users can read/write their own data
    match /completedDays/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
