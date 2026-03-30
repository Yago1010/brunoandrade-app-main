/**
 * Imprime SHA-1 e SHA-256 do keystore de DEBUG (android/app/debug.keystore).
 * Cole o SHA-1 no Firebase Console → Projeto → Configurações → Seu app Android
 * → Impressões digitais do certificado.
 */
const { execSync } = require("child_process");
const path = require("path");

const keystore = path.join(__dirname, "..", "android", "app", "debug.keystore");

try {
  const out = execSync(
    `keytool -list -v -keystore "${keystore}" -alias androiddebugkey -storepass android -keypass android`,
    { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }
  );
  console.log(out);
  console.log(
    "\n→ Firebase Console: Configurações do projeto → App Android (com.weesoft.protocolobrucewayne) → Adicionar impressão digital"
  );
} catch (e) {
  console.error(
    "Falha ao executar keytool. Instale o JDK e use:\n",
    `keytool -list -v -keystore "${keystore}" -alias androiddebugkey -storepass android -keypass android`
  );
  process.exit(1);
}
