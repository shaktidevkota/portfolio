export interface Education { degree: string; institution: string; college?: string; place?: string; period?: string; grade?: string; track?: string }
export interface Experience { role: string; organization: string; location?: string; period?: string; duration?: string; department?: string; summary?: string; responsibilities: string[] }
export interface Profile {
  name: string; label?: string; headline?: string; designation?: string; intro?: string; availability?: string;
  about: string[]; highlights: { label: string; value: string }[];
  education: Education[]; experience: Experience[]; languages: string[]; interests: string[];
  contact: { email?: string; phone?: string; location?: string; linkedin?: string };
}
export interface Skill { _id?: string; name: string; category: string; order?: number }
export interface Certificate { _id?: string; title: string; issuer: string; category?: string; issuedDate?: string; description?: string; skills?: string[]; imageUrl?: string; order?: number }
export interface ResearchBlock { heading?: string; paragraphs?: string[]; bullets?: string[] }
export interface Research {
  _id?: string; slug: string; title: string; category?: string; authorship?: string; period?: string; summary?: string;
  sections: ResearchBlock[]; chart?: { title?: string; note?: string; max?: number; items: { label: string; value: number }[] };
  skills?: string[]; relatedArticles?: string[];
}
export interface ArticleBlock { type: 'h2' | 'p' | 'ul' | 'quote'; text?: string; items?: string[] }
export interface Article {
  _id?: string; slug: string; title: string; excerpt?: string; category?: string; content: ArticleBlock[];
  readingMinutes?: number; publishedAt?: string; relatedResearch?: string; sourceNote?: string;
}
