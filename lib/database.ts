export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// Questions par défaut pour l'application
export const defaultQuestions: Omit<Question, 'id'>[] = [
  // Questions sur les pays
  {
    question: "Quel est le plus grand pays du monde en superficie ?",
    options: ["Chine", "États-Unis", "Russie", "Canada"],
    answer: 2,
    category: "countries",
    difficulty: "easy"
  },
  {
    question: "Quelle est la capitale du Brésil ?",
    options: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"],
    answer: 1,
    category: "countries",
    difficulty: "medium"
  },
  {
    question: "Quel pays a le plus grand nombre d'habitants ?",
    options: ["Inde", "Chine", "États-Unis", "Indonésie"],
    answer: 1,
    category: "countries",
    difficulty: "easy"
  },
  {
    question: "Quelle est la monnaie du Japon ?",
    options: ["Yen", "Won", "Yuan", "Ringgit"],
    answer: 0,
    category: "countries",
    difficulty: "medium"
  },
  {
    question: "Quel pays est connu comme le pays du soleil levant ?",
    options: ["Corée du Sud", "Japon", "Chine", "Thaïlande"],
    answer: 1,
    category: "countries",
    difficulty: "easy"
  },
  {
    question: "Quel pays a la forme d'une botte ?",
    options: ["Espagne", "Italie", "Grèce", "Portugal"],
    answer: 1,
    category: "countries",
    difficulty: "easy"
  },
  {
    question: "Quelle est la capitale de l'Afrique du Sud ?",
    options: ["Johannesburg", "Le Cap", "Pretoria", "Durban"],
    answer: 2,
    category: "countries",
    difficulty: "hard"
  },
  {
    question: "Quel pays est le plus grand producteur de café au monde ?",
    options: ["Colombie", "Brésil", "Vietnam", "Éthiopie"],
    answer: 1,
    category: "countries",
    difficulty: "medium"
  },
  {
    question: "Quel pays a le plus de fuseaux horaires ?",
    options: ["États-Unis", "Russie", "France", "Canada"],
    answer: 1,
    category: "countries",
    difficulty: "hard"
  },
  {
    question: "Quelle est la plus ancienne république du monde ?",
    options: ["France", "États-Unis", "San Marino", "Suisse"],
    answer: 2,
    category: "countries",
    difficulty: "hard"
  },

  // Questions sur les villes
  {
    question: "Quelle ville est surnommée la Ville Lumière ?",
    options: ["Londres", "Paris", "Berlin", "Rome"],
    answer: 1,
    category: "cities",
    difficulty: "easy"
  },
  {
    question: "Quelle est la capitale de l'Australie ?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    answer: 2,
    category: "cities",
    difficulty: "medium"
  },
  {
    question: "Quelle ville abrite la Tour Eiffel ?",
    options: ["Lyon", "Marseille", "Paris", "Nice"],
    answer: 2,
    category: "cities",
    difficulty: "easy"
  },
  {
    question: "Quelle est la plus grande ville du Canada ?",
    options: ["Toronto", "Montréal", "Vancouver", "Calgary"],
    answer: 0,
    category: "cities",
    difficulty: "medium"
  },
  {
    question: "Quelle ville est la capitale de la Chine ?",
    options: ["Shanghai", "Pékin", "Guangzhou", "Shenzhen"],
    answer: 1,
    category: "cities",
    difficulty: "easy"
  },
  {
    question: "Quelle ville est surnommée la Grande Pomme ?",
    options: ["Los Angeles", "New York", "Chicago", "Boston"],
    answer: 1,
    category: "cities",
    difficulty: "easy"
  },
  {
    question: "Quelle ville abrite le Colisée ?",
    options: ["Athènes", "Rome", "Florence", "Venise"],
    answer: 1,
    category: "cities",
    difficulty: "medium"
  },
  {
    question: "Quelle est la capitale de la Turquie ?",
    options: ["Istanbul", "Ankara", "Izmir", "Bursa"],
    answer: 1,
    category: "cities",
    difficulty: "medium"
  },
  {
    question: "Quelle ville est la plus peuplée du monde ?",
    options: ["Shanghai", "Tokyo", "Delhi", "Mumbai"],
    answer: 1,
    category: "cities",
    difficulty: "hard"
  },
  {
    question: "Quelle ville abrite le Taj Mahal ?",
    options: ["New Delhi", "Mumbai", "Agra", "Jaipur"],
    answer: 2,
    category: "cities",
    difficulty: "medium"
  },

  // Questions de culture générale
  {
    question: "Combien y a-t-il de continents sur Terre ?",
    options: ["5", "6", "7", "8"],
    answer: 2,
    category: "general",
    difficulty: "easy"
  },
  {
    question: "Qui a peint la Joconde ?",
    options: ["Van Gogh", "Picasso", "Léonard de Vinci", "Monet"],
    answer: 2,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Quel est le plus grand océan du monde ?",
    options: ["Atlantique", "Pacifique", "Indien", "Arctique"],
    answer: 1,
    category: "general",
    difficulty: "easy"
  },
  {
    question: "En quelle année a eu lieu la Révolution française ?",
    options: ["1789", "1799", "1769", "1779"],
    answer: 0,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Quel est le symbole chimique de l'or ?",
    options: ["Ag", "Au", "Fe", "Cu"],
    answer: 1,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Combien de planètes y a-t-il dans notre système solaire ?",
    options: ["7", "8", "9", "10"],
    answer: 1,
    category: "general",
    difficulty: "easy"
  },
  {
    question: "Quel est le plus grand désert du monde ?",
    options: ["Sahara", "Gobi", "Antarctique", "Arctique"],
    answer: 2,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Qui a écrit 'Roméo et Juliette' ?",
    options: ["Molière", "Shakespeare", "Cervantes", "Dante"],
    answer: 1,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Quel est le plus grand mammifère terrestre ?",
    options: ["Éléphant d'Afrique", "Girafe", "Rhinocéros", "Hippopotame"],
    answer: 0,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Quel est le point le plus haut du monde ?",
    options: ["K2", "Mont Everest", "Kangchenjunga", "Lhotse"],
    answer: 1,
    category: "general",
    difficulty: "easy"
  },
  {
    question: "Quel est le plus petit pays du monde ?",
    options: ["Monaco", "Vatican", "San Marino", "Liechtenstein"],
    answer: 1,
    category: "general",
    difficulty: "medium"
  },
  {
    question: "Quel est le plus grand poisson du monde ?",
    options: ["Baleine bleue", "Requin baleine", "Thon rouge", "Espadon"],
    answer: 1,
    category: "general",
    difficulty: "hard"
  },
  {
    question: "Quel est le plus ancien monument du monde ?",
    options: ["Pyramides d'Égypte", "Stonehenge", "Göbekli Tepe", "Machu Picchu"],
    answer: 2,
    category: "general",
    difficulty: "hard"
  },
  {
    question: "Quel est le plus grand volcan actif du monde ?",
    options: ["Mauna Loa", "Etna", "Vésuve", "Krakatoa"],
    answer: 0,
    category: "general",
    difficulty: "hard"
  },
  {
    question: "Quel est le plus grand lac d'eau douce du monde ?",
    options: ["Lac Supérieur", "Lac Victoria", "Lac Baïkal", "Lac Michigan"],
    answer: 2,
    category: "general",
    difficulty: "hard"
  }
];

class QuizDatabase {
  private questions: Question[] = [];

  constructor() {
    this.initDatabase();
  }

  private initDatabase() {
    // Ajouter des IDs aux questions par défaut
    this.questions = defaultQuestions.map((q, index) => ({
      ...q,
      id: index + 1
    }));
  }

  public async insertQuestions(questions: Omit<Question, 'id'>[]) {
    // Simuler l'insertion
    const newQuestions = questions.map((q, index) => ({
      ...q,
      id: this.questions.length + index + 1
    }));
    this.questions.push(...newQuestions);
  }

  public async getQuestionsByCategory(category: string, limit: number = 10): Promise<Question[]> {
    const categoryQuestions = this.questions.filter(q => q.category === category);
    // Mélanger les questions pour les rendre aléatoires
    const shuffled = categoryQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, limit);
  }

  public async getAllCategories(): Promise<string[]> {
    const categories = [...new Set(this.questions.map(q => q.category))];
    return categories;
  }

  public async getQuestionCount(category?: string): Promise<number> {
    if (category) {
      return this.questions.filter(q => q.category === category).length;
    }
    return this.questions.length;
  }
}

export const quizDB = new QuizDatabase();

// Initialiser la base de données avec les questions par défaut
export const initializeDatabase = async () => {
  try {
    console.log('Base de données initialisée avec les questions par défaut');
  } catch (error) {
    console.error('Erreur lors de l\'initialisation de la base de données:', error);
  }
}; 