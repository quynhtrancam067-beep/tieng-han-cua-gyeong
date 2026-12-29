export type Vocab = { id: string; korean: string; meaning: string; pronunciation?: string; example?: string; status: 'new'|'known'|'learning'; due_at: string; interval_days: number; lesson_id: string };
export type Lesson = { id: string; title: string; source_name: string; image_url?: string; extracted_text: string; created_at: string; vocabulary?: Vocab[] };
