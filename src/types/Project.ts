export interface Project {
  id: string;
  name: string;
  description: string;
  framework: 'react' | 'vue' | 'html';
  generatedCode: string;
  createdAt: Date;
  status: 'draft' | 'published' | 'deploying';
  deployUrl?: string;
  language?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  framework: 'react' | 'vue' | 'html';
  category: string;
  preview: string;
  code: string;
  tags: string[];
}