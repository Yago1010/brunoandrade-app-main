# Fontes — Avenir Next (padrão do projeto)

O ficheiro **`design-system.json`** já define a família **Avenir Next** (`AvenirNext-Regular`, `AvenirNext-DemiBold`, etc.). O **`designSystem.ts`** está alinhado com isso.

## iOS

O sistema inclui **Avenir Next**. Só embutimos **Gebuk** (`Gebuk-Regular`).

## Android

O Android **não** traz Avenir Next. No arranque, o app regista os **mesmos nomes** usados no código e carrega ficheiros **Montserrat** (pacote `@expo-google-fonts/montserrat`, licença SIL OFL), com pesos equivalentes:

| Nome no app        | Peso embutido   |
|--------------------|-----------------|
| AvenirNext-Light   | Montserrat 300  |
| AvenirNext-Regular | Montserrat 400  |
| AvenirNext-Medium  | Montserrat 500  |
| AvenirNext-DemiBold / AvenirNextLTPro-Demi | Montserrat 600 |
| AvenirNext-Bold    | Montserrat 700  |
| AvenirNext-Heavy   | Montserrat 800  |
| `Avenir Next` (com espaço) | = Regular |

Configuração em `src/app/config/loadAppFonts.ts`.

### Usar ficheiros Avenir Next oficiais (licença Linotype)

1. Coloque os `.ttf` / `.otf` em `assets/fonts/avenir-next/` com nomes que corresponda aos usados no código.
2. Em `loadAppFonts.ts`, substitua os imports de `Montserrat_*` por `require("../../../assets/fonts/avenir-next/....")` para cada chave.

## Gebuk

Continua em `assets/fonts/Gebuk-Regular.ttf` e em `app.json` → `fonts`.
