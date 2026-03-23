# Quiz Steps - Get Out App

## Estrutura dos Steps do Quiz

### Step 1 - Gênero
- **ID**: `gender`
- **Type**: `singleSelect`
- **Data Key**: `gender`
- **Options**: 
  - `male` (Homem / Male / Hombre)
  - `female` (Mulher / Female / Mujer)
  - `other` (Outro / Other / Otro)

### Step 2 - Hábitos a Mudar
- **ID**: `habitsToChange`
- **Type**: `multiSelect`
- **Data Key**: `habitsToChange`
- **Options**:
  - `eatWithPhone` - Uso celular durante refeições
  - `ignoreOthers` - Ignoro pessoas ao redor
  - `checkPhoneConstantly` - Verifico celular o tempo todo
  - `useWhileDriving` - Uso celular enquanto dirijo
  - `useInBed` - Uso celular na cama
  - `feelBadAfter` - Me sinto mal após usar celular
  - `feelAnxious` - Sinto ansiedade ou estresse
  - `interruptWork` - Interrompo meu trabalho
  - `scrollOnWakeUp` - Rolo feed ao acordar

### Step 3 - Idade
- **ID**: `age`
- **Type**: `agePicker`
- **Data Key**: `age`
- **Range**: 0-100 anos

### Step 4 - Ocupação
- **ID**: `occupation`
- **Type**: `singleSelect`
- **Data Key**: `occupation`
- **Options**:
  - `highSchool` - Estudante Ensino Médio
  - `college` - Estudante Universitário
  - `postGrad` - Pós-Graduado
  - `softwareDev` - Desenvolvimento de Software
  - `ceoFounder` - CEO/Fundador
  - `remoteWorker` - Trabalhador Remoto
  - `financeOps` - Finanças/Operações/Consultoria
  - `artContent` - Arte/Conteúdo
  - `other` - Outro

### Step 5 - Introdução
- **ID**: `intro`
- **Type**: `transition`

### Step 6 - Notícias Ruins (Estatísticas)
- **ID**: `badNews`
- **Type**: `info`

### Step 7 - Boas Notícias
- **ID**: `goodNews`
- **Type**: `info`

### Step 8 - Conexão Screen Time
- **ID**: `screenTimeConnection`
- **Type**: `info`

### Step 9 - Permissões Screen Time
- **ID**: `screenTimePermission`
- **Type**: `screenTime`

### Step 10 - Face ID Confirmation
- **ID**: `faceIdConfirmation`
- **Type**: `info`

### Step 11 - Resultados Personalizados
- **ID**: `weeklyResults`
- **Type**: `results`

## Dados Coletados

```typescript
interface IQuizData {
  gender: string;          // Step 1
  habitsToChange: string[]; // Step 2
  age: string;             // Step 3
  occupation: string;      // Step 4
}
```

## Notas de Implementação

- **Steps Removidos**: `name` e `email` foram removidos (essas informações são coletadas na criação da conta)
- **Primeiro Step**: O quiz agora começa com a pergunta sobre gênero
- **Total de Steps**: 11 steps
- **Sem Emojis**: Todas as traduções foram atualizadas para remover emojis das opções

