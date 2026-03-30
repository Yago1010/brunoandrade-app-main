/**
 * A pasta ios/ só é gerada no macOS ou Linux. No Windows o Expo ignora iOS de propósito.
 */
const { spawnSync } = require("child_process");

const extraArgs = process.argv.slice(2);

function run(cmd, args) {
  const result = spawnSync(cmd, args, {
    stdio: "inherit",
    shell: true,
    env: process.env,
  });
  process.exit(result.status === null ? 1 : result.status);
}

if (process.platform === "win32") {
  console.log(`
[prebuild iOS] No Windows o Expo NÃO gera a pasta ios/ (só macOS/Linux).

Opções:
  • Build iOS na nuvem:  npm run build:ios:preview
  • Gerar ios/ num Mac:  npx expo prebuild --platform ios
  • Gerar só Android aqui: npx expo prebuild --platform android

Guia: docs/IOS-BUILD.md
`);
  process.exit(1);
}

run("npx", ["expo", "prebuild", "--platform", "ios", ...extraArgs]);
