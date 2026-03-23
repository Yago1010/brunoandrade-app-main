const { execSync } = require("child_process");
const path = require("path");

const SCRIPT_CONFIG = {
  encoding: "utf-8",
  stdio: "pipe",
  maxRecentLogs: 100,
  commands: {
    eslint: {
      check: "src --ext .ts,.tsx,.js,.jsx -f json",
      fix: "src --ext .ts,.tsx,.js,.jsx --fix",
    },
    prettier: {
      fix: "prettier --write \"src/**/*.{ts,tsx,js,jsx,json,md}\" \"*.{ts,tsx,js,jsx,json,md}\"",
    },
    typecheck: {
      check: "tsc --noEmit",
    },
  },
};

class CodeFixer {
  constructor() {
    this.rootPath = process.cwd();
    this.issues = {
      eslint: [],
      typescript: [],
      prettier: []
    };
    process.chdir(this.rootPath);
  }

  executeCommand(command, captureOutput = true) {
    try {
      const result = execSync(command, {
        encoding: SCRIPT_CONFIG.encoding,
        stdio: captureOutput ? SCRIPT_CONFIG.stdio : "inherit",
      });
      return { success: true, output: result, error: null };
    } catch (error) {
      return { 
        success: false, 
        output: error.stdout || "", 
        error: error.stderr || error.message 
      };
    }
  }

  executeESLint(command) {
    return this.executeCommand(`eslint ${command}`);
  }

  executePrettier() {
    console.log("\n🎨 Executando Prettier...");
    const result = this.executeCommand(SCRIPT_CONFIG.commands.prettier.fix, false);
    if (result.success) {
      console.log("✅ Formatação concluída");
    } else {
      console.log("❌ Problemas encontrados no Prettier:");
      console.log(result.error);
      this.issues.prettier.push(result.error);
    }
    return result.success;
  }

  executeTypeCheck() {
    console.log("\n🔍 Verificando TypeScript...");
    const result = this.executeCommand(SCRIPT_CONFIG.commands.typecheck.check, false);
    if (result.success) {
      console.log("✅ TypeScript: Nenhum erro encontrado");
    } else {
      console.log("❌ TypeScript: Erros encontrados");
      this.issues.typescript.push(result.error);
    }
    return result.success;
  }

  getESLintResults() {
    const result = this.executeESLint(SCRIPT_CONFIG.commands.eslint.check);
    if (result.success) {
      try {
        return JSON.parse(result.output);
      } catch (error) {
        console.error("❌ Erro ao parsear resultados do ESLint:", error.message);
        return [];
      }
    } else {
      try {
        return JSON.parse(result.output);
      } catch (error) {
        console.error("❌ Erro ao obter resultados do ESLint:", result.error);
        return [];
      }
    }
  }

  runESLintAutoFix() {
    console.log("\n🔧 Executando ESLint auto-fix...");
    const result = this.executeESLint(SCRIPT_CONFIG.commands.eslint.fix);
    if (result.success) {
      console.log("✅ Correções automáticas concluídas");
    } else {
      console.log("⚠️  Algumas correções automáticas foram aplicadas, mas problemas restantes foram encontrados");
    }
    return result.success;
  }

  formatFilePath(filePath) {
    return path.relative(this.rootPath, filePath);
  }

  formatErrorMessages(messages) {
    return messages.reduce((acc, msg) => {
      const ruleId = msg.ruleId || "unknown";
      if (!acc[ruleId]) {
        acc[ruleId] = [];
      }
      acc[ruleId].push(msg);
      return acc;
    }, {});
  }

  collectESLintIssues() {
    console.log("\n🔍 Coletando problemas do ESLint...");
    const results = this.getESLintResults();
    const eslintIssues = results.filter((result) => result.messages.length > 0);
    
    if (eslintIssues.length > 0) {
      this.issues.eslint = eslintIssues;
      console.log(`⚠️  Encontrados problemas em ${eslintIssues.length} arquivo(s)`);
    } else {
      console.log("✅ ESLint: Nenhum problema encontrado");
    }
  }

  printAllIssues() {
    let hasAnyIssues = false;

    // Prettier issues
    if (this.issues.prettier.length > 0) {
      console.log("\n📝 PROBLEMAS DE FORMATAÇÃO (Prettier):");
      this.issues.prettier.forEach((issue, index) => {
        console.log(`\n${index + 1}. ${issue}`);
      });
      hasAnyIssues = true;
    }

    // TypeScript issues
    if (this.issues.typescript.length > 0) {
      console.log("\n🔷 PROBLEMAS DE TYPESCRIPT:");
      this.issues.typescript.forEach((issue, index) => {
        console.log(`\n${index + 1}. ${issue}`);
      });
      hasAnyIssues = true;
    }

    // ESLint issues
    if (this.issues.eslint.length > 0) {
      console.log("\n⚠️  PROBLEMAS DE LINT (ESLint):");
      
      this.issues.eslint.forEach((result) => {
        const relativePath = this.formatFilePath(result.filePath);
        console.log(`\n📁 ${relativePath}:`);

        const groupedByRule = this.formatErrorMessages(result.messages);

        Object.entries(groupedByRule).forEach(([rule, messages]) => {
          console.log(`\n   [${rule}]:`);
          messages.forEach((msg) => {
            const severity = msg.severity === 1 ? "⚠️" : "❌";
            console.log(
              `      ${severity} Linha ${msg.line}, Coluna ${msg.column}: ${msg.message}`
            );
          });
        });
      });
      hasAnyIssues = true;
    }

    if (!hasAnyIssues) {
      console.log("\n✨ Nenhum problema encontrado! Código limpo e pronto para uso!");
      return false;
    }

    return true;
  }

  hasErrors() {
    const hasESLintErrors = this.issues.eslint.some((result) => 
      result.messages.some((msg) => msg.severity === 2)
    );
    const hasTypeScriptErrors = this.issues.typescript.length > 0;
    const hasPrettierErrors = this.issues.prettier.length > 0;
    
    return hasESLintErrors || hasTypeScriptErrors || hasPrettierErrors;
  }

  async fix() {
    console.log("🚀 Iniciando processo de correção de código...\n");

    try {
      // Passo 1: Executar Prettier (não para se falhar)
      this.executePrettier();

      // Passo 2: Executar ESLint auto-fix (não para se falhar)
      this.runESLintAutoFix();

      // Passo 3: Coletar todos os problemas restantes
      this.executeTypeCheck();
      this.collectESLintIssues();

      // Passo 4: Reportar todos os problemas de uma vez
      console.log("\n" + "=".repeat(60));
      console.log("📋 RELATÓRIO FINAL DE PROBLEMAS");
      console.log("=".repeat(60));

      const hasIssues = this.printAllIssues();

      if (hasIssues) {
        console.log("\n" + "=".repeat(60));
        if (this.hasErrors()) {
          console.log("❌ Processo concluído com erros que precisam ser corrigidos manualmente.");
          process.exit(1);
        } else {
          console.log("⚠️  Processo concluído com avisos (warnings) que podem ser ignorados.");
        }
      } else {
        console.log("\n🎉 Processo concluído com sucesso!");
      }

    } catch (error) {
      console.error("\n❌ Erro durante o processo:", error.message);
      process.exit(1);
    }
  }
}

(async () => {
  try {
    const fixer = new CodeFixer();
    await fixer.fix();
  } catch (error) {
    console.error("❌ Erro inesperado:", error.message);
    process.exit(1);
  }
})(); 