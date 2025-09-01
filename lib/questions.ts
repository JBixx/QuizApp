export interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
}

export const questionsData: { [key: string]: Question[] } = {
  countries: [
    {
      question: "Quelle est la capitale de la France ?",
      options: ["Londres", "Berlin", "Paris", "Madrid"],
      correct: 2,
      explanation: "Paris est la capitale et la plus grande ville de France.",
      difficulty: "easy",
      category: "countries"
    },
    {
      question: "Quel pays a la plus grande population au monde ?",
      options: ["Inde", "Chine", "États-Unis", "Russie"],
      correct: 1,
      explanation: "La Chine a la plus grande population du monde.",
      difficulty: "easy",
      category: "countries"
    },
    {
      question: "Quel est le plus grand pays par superficie ?",
      options: ["Canada", "Chine", "États-Unis", "Russie"],
      correct: 3,
      explanation: "La Russie est le plus grand pays par superficie.",
      difficulty: "medium",
      category: "countries"
    },
    {
      question: "Quel pays est connu comme le Pays du Soleil Levant ?",
      options: ["Chine", "Corée", "Japon", "Thaïlande"],
      correct: 2,
      explanation: "Le Japon est connu comme le Pays du Soleil Levant.",
      difficulty: "medium",
      category: "countries"
    },
    {
      question: "Quelle est la capitale de l'Australie ?",
      options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
      correct: 2,
      explanation: "Canberra est la capitale de l'Australie.",
      difficulty: "medium",
      category: "countries"
    },
    {
      question: "Quel pays a le plus de fuseaux horaires ?",
      options: ["Russie", "États-Unis", "France", "Canada"],
      correct: 2,
      explanation: "La France a le plus de fuseaux horaires grâce à ses territoires d'outre-mer.",
      difficulty: "hard",
      category: "countries"
    },
    {
      question: "Quel est le plus petit pays du monde ?",
      options: ["Monaco", "Vatican", "San Marin", "Liechtenstein"],
      correct: 1,
      explanation: "Le Vatican est le plus petit pays du monde.",
      difficulty: "medium",
      category: "countries"
    },
    {
      question: "Quel pays a le plus de langues officielles ?",
      options: ["Inde", "Afrique du Sud", "Suisse", "Canada"],
      correct: 0,
      explanation: "L'Inde a 22 langues officielles reconnues.",
      difficulty: "hard",
      category: "countries"
    }
  ],
  
  cities: [
    {
      question: "Quelle ville est connue comme la Grande Pomme ?",
      options: ["Los Angeles", "Chicago", "New York", "Boston"],
      correct: 2,
      explanation: "New York est connue comme la Grande Pomme.",
      difficulty: "easy",
      category: "cities"
    },
    {
      question: "Quelle est la capitale du Japon ?",
      options: ["Osaka", "Kyoto", "Tokyo", "Yokohama"],
      correct: 2,
      explanation: "Tokyo est la capitale du Japon.",
      difficulty: "easy",
      category: "cities"
    },
    {
      question: "Quelle ville abrite la Tour Eiffel ?",
      options: ["Londres", "Berlin", "Paris", "Rome"],
      correct: 2,
      explanation: "La Tour Eiffel se trouve à Paris, France.",
      difficulty: "easy",
      category: "cities"
    },
    {
      question: "Quelle est la plus grande ville du Brésil ?",
      options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
      correct: 1,
      explanation: "São Paulo est la plus grande ville du Brésil.",
      difficulty: "medium",
      category: "cities"
    },
    {
      question: "Quelle ville est connue comme la Ville Lumière ?",
      options: ["Paris", "Londres", "Rome", "Amsterdam"],
      correct: 0,
      explanation: "Paris est connue comme la Ville Lumière.",
      difficulty: "medium",
      category: "cities"
    },
    {
      question: "Quelle ville a le plus de gratte-ciels au monde ?",
      options: ["New York", "Hong Kong", "Dubai", "Shanghai"],
      correct: 1,
      explanation: "Hong Kong a le plus de gratte-ciels au monde.",
      difficulty: "hard",
      category: "cities"
    },
    {
      question: "Quelle est la ville la plus peuplée d'Afrique ?",
      options: ["Le Caire", "Lagos", "Kinshasa", "Johannesburg"],
      correct: 1,
      explanation: "Lagos au Nigeria est la ville la plus peuplée d'Afrique.",
      difficulty: "hard",
      category: "cities"
    },
    {
      question: "Quelle ville est construite sur 118 îles ?",
      options: ["Venise", "Stockholm", "Amsterdam", "Copenhague"],
      correct: 1,
      explanation: "Stockholm est construite sur 118 îles.",
      difficulty: "medium",
      category: "cities"
    }
  ],
  
  culture: [
    {
      question: "Qui a peint la Joconde ?",
      options: ["Van Gogh", "Léonard de Vinci", "Picasso", "Rembrandt"],
      correct: 1,
      explanation: "Léonard de Vinci a peint la Joconde.",
      difficulty: "easy",
      category: "culture"
    },
    {
      question: "Quelle planète est la plus proche du Soleil ?",
      options: ["Vénus", "Mercure", "Terre", "Mars"],
      correct: 1,
      explanation: "Mercure est la planète la plus proche du Soleil.",
      difficulty: "easy",
      category: "culture"
    },
    {
      question: "Quel est le plus grand océan de la Terre ?",
      options: ["Atlantique", "Indien", "Arctique", "Pacifique"],
      correct: 3,
      explanation: "L'océan Pacifique est le plus grand océan de la Terre.",
      difficulty: "easy",
      category: "culture"
    },
    {
      question: "Qui a écrit 'Roméo et Juliette' ?",
      options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
      correct: 1,
      explanation: "William Shakespeare a écrit 'Roméo et Juliette'.",
      difficulty: "medium",
      category: "culture"
    },
    {
      question: "Quel est le symbole chimique de l'or ?",
      options: ["Ag", "Au", "Fe", "Cu"],
      correct: 1,
      explanation: "Au est le symbole chimique de l'or.",
      difficulty: "medium",
      category: "culture"
    },
    {
      question: "Quel est le plus grand désert du monde ?",
      options: ["Sahara", "Antarctique", "Gobi", "Kalahari"],
      correct: 1,
      explanation: "L'Antarctique est le plus grand désert du monde.",
      difficulty: "hard",
      category: "culture"
    },
    {
      question: "Quel est le plus grand mammifère terrestre ?",
      options: ["Éléphant d'Afrique", "Girafe", "Rhinocéros", "Hippopotame"],
      correct: 0,
      explanation: "L'éléphant d'Afrique est le plus grand mammifère terrestre.",
      difficulty: "medium",
      category: "culture"
    },
    {
      question: "Quel est le plus grand volcan actif du monde ?",
      options: ["Mauna Loa", "Kilauea", "Etna", "Vésuve"],
      correct: 0,
      explanation: "Le Mauna Loa à Hawaï est le plus grand volcan actif du monde.",
      difficulty: "hard",
      category: "culture"
    }
  ],
  
  history: [
    {
      question: "En quelle année a eu lieu la Révolution française ?",
      options: ["1789", "1799", "1769", "1779"],
      correct: 0,
      explanation: "La Révolution française a commencé en 1789.",
      difficulty: "easy",
      category: "history"
    },
    {
      question: "Qui était le premier empereur romain ?",
      options: ["Jules César", "Auguste", "Néron", "Caligula"],
      correct: 1,
      explanation: "Auguste était le premier empereur romain.",
      difficulty: "medium",
      category: "history"
    },
    {
      question: "Quel événement a marqué le début de la Première Guerre mondiale ?",
      options: ["L'assassinat de l'archiduc François-Ferdinand", "La bataille de Verdun", "Le traité de Versailles", "La révolution russe"],
      correct: 0,
      explanation: "L'assassinat de l'archiduc François-Ferdinand a déclenché la Première Guerre mondiale.",
      difficulty: "medium",
      category: "history"
    },
    {
      question: "Quel était le surnom de Napoléon Bonaparte ?",
      options: ["Le Petit Caporal", "L'Empereur", "Le Général", "Le Conquérant"],
      correct: 0,
      explanation: "Napoléon était surnommé 'Le Petit Caporal'.",
      difficulty: "medium",
      category: "history"
    },
    {
      question: "Quel était le premier président des États-Unis ?",
      options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
      correct: 2,
      explanation: "George Washington était le premier président des États-Unis.",
      difficulty: "easy",
      category: "history"
    },
    {
      question: "En quelle année Christophe Colomb a-t-il découvert l'Amérique ?",
      options: ["1492", "1498", "1500", "1485"],
      correct: 0,
      explanation: "Christophe Colomb a découvert l'Amérique en 1492.",
      difficulty: "easy",
      category: "history"
    },
    {
      question: "Quel était le nom de la première femme dans l'espace ?",
      options: ["Sally Ride", "Valentina Terechkova", "Mae Jemison", "Eileen Collins"],
      correct: 1,
      explanation: "Valentina Terechkova était la première femme dans l'espace.",
      difficulty: "hard",
      category: "history"
    },
    {
      question: "Quel était le surnom de Jeanne d'Arc ?",
      options: ["La Pucelle d'Orléans", "La Vierge de France", "La Sainte de Domrémy", "La Guerrière de Dieu"],
      correct: 0,
      explanation: "Jeanne d'Arc était surnommée 'La Pucelle d'Orléans'.",
      difficulty: "medium",
      category: "history"
    }
  ],
  
  science: [
    {
      question: "Quel est le symbole chimique de l'eau ?",
      options: ["H2O", "CO2", "O2", "N2"],
      correct: 0,
      explanation: "H2O est le symbole chimique de l'eau.",
      difficulty: "easy",
      category: "science"
    },
    {
      question: "Quel est le plus grand organe du corps humain ?",
      options: ["Cœur", "Poumons", "Peau", "Foie"],
      correct: 2,
      explanation: "La peau est le plus grand organe du corps humain.",
      difficulty: "medium",
      category: "science"
    },
    {
      question: "Quel est le nom de la force qui attire les objets vers la Terre ?",
      options: ["Magnétisme", "Gravité", "Électricité", "Friction"],
      correct: 1,
      explanation: "La gravité est la force qui attire les objets vers la Terre.",
      difficulty: "easy",
      category: "science"
    },
    {
      question: "Quel est le point d'ébullition de l'eau en degrés Celsius ?",
      options: ["90°C", "100°C", "110°C", "120°C"],
      correct: 1,
      explanation: "L'eau bout à 100°C au niveau de la mer.",
      difficulty: "easy",
      category: "science"
    },
    {
      question: "Quel est le nom de la théorie de l'évolution ?",
      options: ["Théorie de Darwin", "Théorie de Newton", "Théorie d'Einstein", "Théorie de Galilée"],
      correct: 0,
      explanation: "La théorie de l'évolution est associée à Charles Darwin.",
      difficulty: "medium",
      category: "science"
    },
    {
      question: "Quel est le nom de la particule subatomique avec une charge positive ?",
      options: ["Électron", "Neutron", "Proton", "Photon"],
      correct: 2,
      explanation: "Le proton a une charge électrique positive.",
      difficulty: "hard",
      category: "science"
    },
    {
      question: "Quel est le nom de la maladie causée par une carence en vitamine C ?",
      options: ["Rachitisme", "Scorbut", "Béribéri", "Pellagre"],
      correct: 1,
      explanation: "Le scorbut est causé par une carence en vitamine C.",
      difficulty: "medium",
      category: "science"
    },
    {
      question: "Quel est le nom de la théorie qui explique l'origine de l'univers ?",
      options: ["Théorie du Big Bang", "Théorie de la relativité", "Théorie quantique", "Théorie des cordes"],
      correct: 0,
      explanation: "La théorie du Big Bang explique l'origine de l'univers.",
      difficulty: "medium",
      category: "science"
    }
  ],
  
  sports: [
    {
      question: "Quel sport est connu comme 'le roi des sports' ?",
      options: ["Football", "Basketball", "Tennis", "Golf"],
      correct: 0,
      explanation: "Le football est souvent appelé 'le roi des sports'.",
      difficulty: "easy",
      category: "sports"
    },
    {
      question: "Combien de joueurs composent une équipe de basketball ?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "Une équipe de basketball compte 5 joueurs sur le terrain.",
      difficulty: "easy",
      category: "sports"
    },
    {
      question: "Quel pays a remporté le plus de Coupes du monde de football ?",
      options: ["Allemagne", "Argentine", "Brésil", "France"],
      correct: 2,
      explanation: "Le Brésil a remporté le plus de Coupes du monde de football.",
      difficulty: "medium",
      category: "sports"
    },
    {
      question: "Quel est le surnom de Michael Jordan ?",
      options: ["Air Jordan", "King James", "The Black Mamba", "The Answer"],
      correct: 0,
      explanation: "Michael Jordan était surnommé 'Air Jordan'.",
      difficulty: "medium",
      category: "sports"
    },
    {
      question: "Quel sport se joue sur glace avec des bâtons ?",
      options: ["Curling", "Hockey sur glace", "Patinage", "Ski"],
      correct: 1,
      explanation: "Le hockey sur glace se joue avec des bâtons sur glace.",
      difficulty: "easy",
      category: "sports"
    },
    {
      question: "Quel est le record du monde du 100 mètres hommes ?",
      options: ["9,58 secondes", "9,69 secondes", "9,79 secondes", "9,89 secondes"],
      correct: 0,
      explanation: "Le record du monde du 100m est de 9,58 secondes (Usain Bolt).",
      difficulty: "hard",
      category: "sports"
    },
    {
      question: "Quel sport est originaire du Japon ?",
      options: ["Karaté", "Kung-fu", "Taekwondo", "Judo"],
      correct: 3,
      explanation: "Le judo est originaire du Japon.",
      difficulty: "medium",
      category: "sports"
    },
    {
      question: "Quel est le surnom de Roger Federer ?",
      options: ["Le Suisse", "Le Maestro", "Le Roi", "Le Champion"],
      correct: 1,
      explanation: "Roger Federer est surnommé 'Le Maestro'.",
      difficulty: "medium",
      category: "sports"
    }
  ]
};

export const getQuestionsByCategory = (category: string, difficulty?: string): Question[] => {
  const questions = questionsData[category] || [];
  if (difficulty) {
    return questions.filter(q => q.difficulty === difficulty);
  }
  return questions;
};

export const getRandomQuestions = (category: string, count: number = 5): Question[] => {
  const questions = getQuestionsByCategory(category);
  const shuffled = questions.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}; 