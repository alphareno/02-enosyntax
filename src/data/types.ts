export interface CodeExample {
  language: string;
  code: string;
  notes?: string;
}

export interface Concept {
  slug: string;
  title: string;
  category: string;
  description: string;
  difficulty: "beginner" | "intermediate";
  mentalModel: string;
  commonMistakes: string[];
  examples: CodeExample[];
  relatedConcepts?: string[];
}

export interface Algorithm {
  slug: string;
  title: string;
  category: string;
  description: string;
  difficulty: "beginner" | "intermediate";
  timeComplexity: string;
  spaceComplexity: string;
  mentalModel: string;
  commonMistakes: string[];
  examples: CodeExample[];
  relatedAlgorithms?: string[];
}

export interface ConceptCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  concepts: string[];
}
