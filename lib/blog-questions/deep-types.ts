/** Extra depth for a question post: more sections (markdown) and FAQs (rendered + FAQPage schema). */
export interface DeepContent {
  sections: string;
  faqs: Array<{ question: string; answer: string }>;
}
