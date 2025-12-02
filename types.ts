export interface PromptExample {
  type: 'simple' | 'code' | 'chat';
  title?: string;
  description?: string;
  input: string;
  output: string;
  notes?: string;
}

export interface ContentSection {
  id: string;
  title: string;
  subtitle?: string;
  content: (string | PromptExample | { type: 'list'; items: string[] })[];
}

export interface Chapter {
  id: string;
  title: string;
  sections: ContentSection[];
}