interface IAnalysisSection {
  id: string;
  title: string;
  score: number;
}

interface IMappedAnalysisData {
  id: string;
  title: string;
  score: number;
  icon: string;
}

export const mapBackendAnalysisToNewTopics = (
  backendSections: IAnalysisSection[],
  t: (key: string) => string
): IMappedAnalysisData[] => {
  const mapping: { [key: string]: { newKey: string; icon: string } } = {
    identidade: { newKey: "personal", icon: "personal" },
    estilo: { newKey: "personal", icon: "personal" },
    sintomas: { newKey: "professional", icon: "professional" },
    emocionais: { newKey: "professional", icon: "professional" },
    cognitivos: { newKey: "professional", icon: "professional" },
    relacionamentos: { newKey: "social", icon: "social" },
    apego: { newKey: "social", icon: "social" },
    financeiro: { newKey: "financial", icon: "financial" },
    imagem: { newKey: "financial", icon: "financial" },
    dinheiro: { newKey: "financial", icon: "financial" },
    money: { newKey: "financial", icon: "financial" },
    linha: { newKey: "academic", icon: "academic" },
    temporal: { newKey: "academic", icon: "academic" },
    passado: { newKey: "academic", icon: "academic" },
    presente: { newKey: "academic", icon: "academic" },
    futuro: { newKey: "academic", icon: "academic" },
  };

  const newTopics: {
    [key: string]: { title: string; scores: number[]; icon: string };
  } = {
    personal: {
      title: t("home.analysis.personal"),
      scores: [],
      icon: "personal",
    },
    professional: {
      title: t("home.analysis.professional"),
      scores: [],
      icon: "professional",
    },
    financial: {
      title: t("home.analysis.financial"),
      scores: [],
      icon: "financial",
    },
    academic: {
      title: t("home.analysis.academic"),
      scores: [],
      icon: "academic",
    },
    social: { title: t("home.analysis.social"), scores: [], icon: "social" },
  };

  backendSections.forEach((section) => {
    if (!section || !section.title) {
      console.warn("⚠️ [AnalysisMapper] Section or title is undefined:", section);
      return;
    }
    
    const titleLower = section.title.toLowerCase();
    let mappedKey = null;

    for (const [keyword, mapData] of Object.entries(mapping)) {
      if (titleLower.includes(keyword)) {
        mappedKey = mapData.newKey;
        break;
      }
    }

    if (mappedKey && newTopics[mappedKey]) {
      newTopics[mappedKey].scores.push(section.score);
    }
  });

  return Object.entries(newTopics).map(([key, data], index) => {
    const averageScore =
      data.scores.length > 0
        ? Math.round(
            data.scores.reduce((sum, score) => sum + score, 0) /
              data.scores.length
          )
        : 50;

    return {
      id: (index + 1).toString(),
      title: data.title,
      score: averageScore,
      icon: data.icon,
    };
  });
};
