/**
 * iOS local só existe no macOS (Xcode). No Windows/Linux, use EAS Build na nuvem.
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

if (process.platform === "darwin") {
  run("npx", ["expo", "run:ios", ...extraArgs]);
} else {
  console.log(`
[iOS] Neste sistema (${process.platform}) o Expo não compila nem roda iOS localmente.

Faça o build na nuvem (servidor macOS da Expo):

  1) npm install
  2) npx eas-cli login
  3) npm run build:ios:preview

Depois instale o .ipa no iPhone (link do EAS) ou use TestFlight (perfil production).

Mais detalhes: docs/IOS-BUILD.md
`);
  process.exit(1);
}
